import { SayIt } from './SayEs';
import { useEffect, useState } from 'react';
import type { DateKey, Pack } from '../content/types';
import { conceptsOf, itemsOf } from '../content/types';
import { addDays, formatLong, formatShort } from '../engine/dates';
import { isSprint, type TodayPlan } from '../engine/plan';
import { READY_AT, dueCount, notFullCount, packCeilingToday, seenCount, topicReadiness, type ProgressMap } from '../engine/progress';
import { RING_BEFORE_WARM_UP, WARM_UP_SHARE, ringValue } from '../engine/ring';
import { newBadges, type Badge } from '../engine/rewards';
import { nextTask, type Task } from '../engine/tasks';
import { Mascot, type Mood } from './Mascot';
import { MiniLab } from './MiniLab';
import { Ring } from './Ring';
import { play } from './sound';

/** Tomorrow's work, which she can start early. */
export interface AheadDay {
  date: DateKey;
  label: string;
  items: { id: string; title: string; detail: string; done: boolean; start: () => void }[];
}

interface Props {
  pack: Pack;
  plan: TodayPlan;
  progress: ProgressMap;
  points: number;
  today: DateKey;
  /** The stamp right answers are recorded under today: the day, or on the last day the round. */
  when: DateKey;
  /** What the ring shows: how ready she is, with the last part kept for the exam-morning warm-up. */
  ring: number;
  name: string;
  /** Today's tasks, in order. When all are done, the preparation for today is finished. */
  tasks: Task[];
  finished: boolean;
  /** The days on which every task was finished. */
  daysDone: DateKey[];
  /** What tomorrow is for, if there is a tomorrow before the exam. */
  tomorrow?: string;
  /** True until the Guide has been opened once. */
  showGuideHint: boolean;
  /** True when another day is being previewed with ?today= in the address. */
  preview?: boolean;
  onTask: (task: Task) => void;
  /** Tomorrow's lessons, practice and mock, open now. */
  ahead?: AheadDay;
  /** Opens "My toolkit": the system for every kind of problem. */
  onToolkit?: () => void;
  /** A lesson she missed in class and has not done yet: a big card at the top until it is done. */
  catchUp?: { title: string; cards: number; start: () => void };
  /** Called when today's tasks are all done but today is not yet among `daysDone`, so the day gets its tick. */
  onDayDone?: () => void;
  /** Her badges, earned or not, and the ones she has already been shown. */
  badges?: Badge[];
  badgesSeen?: string[];
  /** Called once the new badges have been shown, with every badge earned so far. */
  onBadgesSeen?: (ids: string[]) => void;
  /** True when the sounds are switched off. */
  muted?: boolean;
  onMute?: (muted: boolean) => void;
  /** How many glossary words the pack has. With any, Home offers Part 2 once the day's tasks are finished. */
  glossaryWords?: number;
  /** True once a round of glossary words has been done today. */
  glossaryDone?: boolean;
  onGlossary?: () => void;
  /** A free round, once the tasks are done (or after the exam). Left out, nothing extra is offered. */
  onExtra?: () => void;
  /** Opens the extra practice page. Left out (a daily-journey pack), there is no extra practice at all. */
  onPractise?: () => void;
  /** A daily-journey pack: what today can really reach (only the things in today's tasks or met before). */
  reach?: { percent: number; left: number };
  /** Every test still to come in this app, nearest first, when there is more than one (Spanish: three in one week). */
  week?: { id: string; title: string; date: string; time?: string }[];
  /** The optional bonus round: how many things can still earn a step today. Left out, no bonus round. */
  bonus?: { left: number; start: () => void };
  /** The word under the ring's percentage ("ready", or "learned"). */
  ringWord?: string;
  onGuide: () => void;
  /** Opens the parent's view (study time and the day-by-day tracker). */
  onParent: () => void;
}

function countdown(daysToGo: number): { big: string; small: string } {
  if (daysToGo > 1) return { big: String(daysToGo), small: 'days to go' };
  if (daysToGo === 1) return { big: '1', small: 'day to go' };
  if (daysToGo === 0) return { big: 'Today', small: 'is exam day' };
  return { big: 'Done', small: 'past exam' };
}

/**
 * The line under the ring. A thing to know only gains a level on a day it is answered right, so there is a
 * limit to what today can add: this says what that limit is and how much of it is still to go.
 */
function trackText(plan: TodayPlan, ceiling: number, leftToday: number, notFull: number, warmedUp: boolean): string {
  const lastPart = `The last ${WARM_UP_SHARE}% comes with the warm-up on exam morning.`;
  if (plan.phase === 'exam-day') {
    return warmedUp
      ? `Warm-up done, so your ring has its last ${WARM_UP_SHARE}%. Go and show what you know.`
      : `The warm-up adds the last ${WARM_UP_SHARE}% of your ring. A miss takes nothing away today. Then go and show what you know.`;
  }
  // The last day: every round counts, so the whole ring can be filled today, up to the part kept for the warm-up.
  if (isSprint(plan)) {
    if (notFull === 0) return `Everything is full: ${RING_BEFORE_WARM_UP}%. ${lastPart}`;
    return `Today every round counts: each thing you get right in a new round fills one more step. ${notFull} ${notFull === 1 ? 'thing is' : 'things are'} not full yet. Fill them and you reach ${RING_BEFORE_WARM_UP}%. ${lastPart}`;
  }
  if (leftToday === 0) return 'You have added everything today can add. Each thing counts fully only after three different days, so the rest comes on the days left.';
  return `Today you can reach ${ceiling}%. ${leftToday} ${leftToday === 1 ? 'thing is' : 'things are'} still waiting for a right answer today. Each one counts fully after three different days, so the ring finishes on exam morning.`;
}

/** What Adele's avatar says on Home: always the one next thing to do, and how to do it well. */
function lolaSays(plan: TodayPlan, tasks: Task[], finished: boolean, name: string): { text: string; mood: Mood } {
  const next = nextTask(tasks);
  const doneCount = tasks.filter((t) => t.done).length;
  if (plan.phase === 'past') return { text: `The exam is done. Well done, ${name}! You can still practise here.`, mood: 'happy' };
  if (plan.phase === 'exam-day') {
    return finished
      ? { text: `Warm-up done. You are ready, ${name}. Go and show what you know. Good luck!`, mood: 'cheer' }
      : { text: `Today is the day, ${name}! One quick warm-up of your weakest questions. Nothing new.`, mood: 'wave' };
  }
  if (finished) {
    return { text: "Today's preparation is finished! Close the app and rest. Your brain keeps working on it while you sleep.", mood: 'cheer' };
  }
  if (!next) return { text: `Hi ${name}!`, mood: 'wave' };
  if (doneCount === 0) {
    return { text: `Hi ${name}! ${tasks.length} tasks for today. Start with the first one, or tap any task. ${next.tip}`, mood: 'wave' };
  }
  return { text: `Task ${doneCount + 1} of ${tasks.length}. ${next.tip}`, mood: next.kind === 'fix' ? 'think' : 'happy' };
}

/** '13:40' → '1:40 PM' */
function clockText(time: string): string {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

export function Home({
  pack, plan, progress, points, today, when, ring, name, tasks, finished, daysDone, tomorrow, showGuideHint, preview = false, glossaryWords = 0, glossaryDone = false, onGlossary,
  badges = [], badgesSeen, onBadgesSeen, muted = false, onMute, onDayDone, onTask, ahead, catchUp, onToolkit, onExtra, onPractise, onGuide, onParent, ringWord, reach, bonus, week = [],
}: Props) {
  const ready = ring;
  const cd = countdown(plan.daysToGo);
  const ceiling = ringValue(reach?.percent ?? packCeilingToday(pack, progress, when), false);
  const leftToday = reach?.left ?? dueCount(itemsOf(pack), progress, when);
  const notFull = notFullCount(itemsOf(pack), progress);
  // Keeping up with the countdown: a day is only "behind" when its topics had to be moved onto today.
  const onTrack = plan.catchUp.length === 0;
  const topicName = (id: string) => pack.topics.find((t) => t.id === id)?.short ?? id;
  const all = itemsOf(pack);
  const things = conceptsOf(all).length;
  // A free day in the plan (History, Jenia 5 Dec): no tasks, just rest.
  const restDay = !!pack.journey && plan.phase !== 'exam-day' && !!pack.plan.find((d) => d.day === -plan.daysToGo)?.rest;
  const lola = restDay
    ? { text: pack.review ? `Free day today, ${name}! Just read the guide's questions and answers below, slowly. Tomorrow morning: a three-minute warm-up, then the test.` : `Free day today, ${name}! Rest. Tomorrow morning: a three-minute warm-up, then the test. You can do it!`, mood: 'cheer' as Mood }
    : lolaSays(plan, tasks, finished, name);
  const next = nextTask(tasks);
  const doneCount = tasks.filter((t) => t.done).length;

  // A finished day is normally recorded when its last task ends. This catches the days that were finished
  // another way (for example, the task list got shorter after an update), so the tick and the badges are right.
  const dayRecorded = daysDone.includes(today);
  useEffect(() => {
    if (finished && !dayRecorded) onDayDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, dayRecorded]);

  // Badges earned since she last looked are announced once: a sound, a banner and a "New" mark.
  const [fresh] = useState(() => newBadges(badges, badgesSeen).map((b) => b.id));
  useEffect(() => {
    if (fresh.length === 0) return;
    play('badge');
    onBadgesSeen?.(badges.filter((b) => b.earned).map((b) => b.id));
    // Only when Home opens: the list is fixed for this visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const earnedCount = badges.filter((b) => b.earned).length;
  const nextBadge = badges.find((b) => !b.earned);

  return (
    <>
      <header className="home-head">
        <div>
          <div className="eyebrow">{pack.subject}</div>
          <h1>{pack.title}</h1>
        </div>
        <div className="head-right">
          {onMute && (
            <button type="button" className="sound-btn" onClick={() => onMute(!muted)} aria-pressed={!muted}
              aria-label={muted ? 'Sounds are off. Turn sounds on' : 'Sounds are on. Turn sounds off'}>
              {muted ? '🔇' : '🔊'}
            </button>
          )}
          <span className="points" aria-label={`${points} points`}>⭐ {points}</span>
        </div>
      </header>

      {preview && <p className="preview-note" role="note">Preview: showing {formatLong(today)}. Remove "?today=…" from the address to go back to the real day.</p>}

      {catchUp && (
        <button type="button" className="card catch-up-card" onClick={catchUp.start}>
          <span className="catch-up-icon" aria-hidden="true">📚</span>
          <span className="catch-up-text">
            <strong>Catch up: the lesson you missed</strong>
            <span>{catchUp.title} · {catchUp.cards} Learn cards, step by step</span>
          </span>
          <span className="chev" aria-hidden="true">›</span>
        </button>
      )}

      {plan.phase === 'exam-day' && pack.examMorning && (
        <section className="card exam-morning" aria-labelledby="morning-h">
          <h2 id="morning-h">{pack.examMorning.title}</h2>
          <ul className="plain-list">{pack.examMorning.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      )}

      {onToolkit && (
        <button type="button" className="card link-card toolkit-card" onClick={onToolkit}>
          <span className="link-icon" aria-hidden="true">🧰</span>
          <span>
            <strong>My toolkit: how to solve every type</strong>
            <span className="muted">{pack.toolkit?.length} systems, step by step, each with an example.</span>
          </span>
          <span className="chev" aria-hidden="true">›</span>
        </button>
      )}

      <section className="card countdown-card" aria-label="Countdown and readiness">
        <div className="countdown-row">
          <div className="countdown">
            <div className="countdown-main"><strong>{cd.big}</strong><span>{cd.small}</span></div>
            <small>Exam: {formatLong(pack.date)}{pack.time ? `, ${clockText(pack.time)}` : ''}</small>
          </div>
          <Ring value={ready} size={84} word={ringWord} />
        </div>
        {plan.phase !== 'past' && (
          <p className="track-note">
            <strong className={onTrack ? 'track-ok' : 'track-warn'}>{onTrack ? 'On track' : 'Catching up'}</strong>
            {' '}
            {restDay ? 'A free day: no tasks, just reading. The warm-up on exam morning adds the last part of your ring.' : trackText(plan, ceiling, leftToday, notFull, plan.phase === 'exam-day' && finished)}
          </p>
        )}
      </section>
      {week.length > 1 && (
        <section className="card week-card" aria-label="Your tests">
          <h3>Your {pack.subject} tests</h3>
          <ol className="week-list">
            {week.map((t) => (
              <li key={t.id} className={t.id === pack.id ? 'week-now' : ''}>
                <span className="week-when">{formatLong(t.date)}{t.time ? `, ${clockText(t.time)}` : ''}</span>
                <span className="week-what">{t.title}</span>
                {t.id === pack.id && <span className="week-tag">Practising now</span>}
              </li>
            ))}
          </ol>
          <p className="muted small">After each test the app moves on to the next one by itself.</p>
        </section>
      )}

      <div className="hero">
        <Mascot mood={lola.mood} size={104} animate={lola.mood === 'wave'} />
        <div className="bubble" role="status">{lola.text}</div>
      </div>

      <section className={finished ? 'card today-card tint-good' : 'card today-card'} aria-labelledby="today-h">
        <div className="card-top">
          <span className="card-kicker">Today · {formatShort(today)}</span>
          {tasks.length > 0 && <span className="count-chip">{doneCount} of {tasks.length} done</span>}
        </div>
        <h2 id="today-h">{plan.label}</h2>
        {(restDay || plan.phase === 'exam-day') && pack.review && <ReviewCards review={pack.review} packId={pack.id} />}
        {pack.checklist && plan.phase !== 'past' && <ReportChecklist checklist={pack.checklist} packId={pack.id} open={plan.phase === 'exam-day'} />}
        {pack.ladder && plan.phase !== 'past' && plan.phase !== 'exam-day' && <BandLadder ladder={pack.ladder} />}
        {pack.minilab && plan.phase !== 'past' && plan.phase !== 'exam-day' && <MiniLab {...pack.minilab} />}
        {plan.catchUp.length > 0 && (
          <ul className="chip-list">
            {plan.topics.map((t) => (
              <li key={t} className={plan.catchUp.includes(t) ? 'catch-up' : undefined}>{topicName(t)}</li>
            ))}
          </ul>
        )}
        {plan.catchUp.length > 0 && <p className="muted small">A day was missed, so the plan is spread over the days left.</p>}

        {tasks.length > 0 && (
          <ol className="tasks" aria-label="Today's tasks">
            {tasks.map((t, i) => (
              <li key={t.id}>
                {t.done ? (
                  <div className="task done">
                    <span className="task-num" aria-hidden="true">✓</span>
                    <span className="task-text"><strong>{t.title}</strong><small>Done</small></span>
                  </div>
                ) : t === next ? (
                  <button type="button" className="task next" onClick={() => onTask(t)}>
                    <span className="task-num" aria-hidden="true">{i + 1}</span>
                    <span className="task-text"><strong>{t.title}</strong><small>{t.detail}</small></span>
                    <span className="chev" aria-hidden="true">›</span>
                  </button>
                ) : (
                  // Every task is open: she can pick any of them. The next one in order is highlighted.
                  <button type="button" className="task" onClick={() => onTask(t)}>
                    <span className="task-num" aria-hidden="true">{i + 1}</span>
                    <span className="task-text"><strong>{t.title}</strong><small>{t.detail}</small></span>
                    <span className="chev" aria-hidden="true">›</span>
                  </button>
                )}
              </li>
            ))}
          </ol>
        )}

        {finished ? (
          <>
            <p className="done-today">{plan.phase === 'exam-day' ? '✓ Warm-up done. Good luck in your exam!' : "✓ Today's preparation is finished. Well done!"}</p>
            {tomorrow && <p className="muted">Tomorrow: {tomorrow.charAt(0).toLowerCase() + tomorrow.slice(1)}.</p>}
            {/* The last day: a round still adds to the ring for as long as something is not full. */}
            {isSprint(plan) && notFull > 0 && onExtra && (
              <button type="button" className="btn ghost extra" onClick={onExtra}>
                One more round
                <small>{notFull} {notFull === 1 ? 'thing is' : 'things are'} not full yet</small>
              </button>
            )}
            {/* Optional: a miss in today's tasks can be won back, for as long as something has no right answer today. */}
            {bonus && bonus.left > 0 && !isSprint(plan) && (
              <button type="button" className="btn ghost extra" onClick={bonus.start}>
                Bonus round: earn more today
                <small>Optional · {bonus.left} {bonus.left === 1 ? 'thing' : 'things'} can still earn a step today</small>
              </button>
            )}
            {/* Part 2 is optional: the test covers the slides, and the tasks above cover those. */}
            {glossaryWords > 0 && onGlossary && plan.phase !== 'exam-day' && (
              <button type="button" className="btn ghost extra" onClick={onGlossary}>
                {glossaryDone ? 'Glossary words: another round' : 'Part 2: Glossary words'}
                <small>{glossaryDone ? '✓ Done today · 12 more words' : 'Optional · 12 words · about 10 min'}</small>
              </button>
            )}
            {onPractise && <button type="button" className="btn ghost" onClick={onPractise}>More practice</button>}
          </>
        ) : next ? (
          <button type="button" className="btn primary big" onClick={() => onTask(next)}>
            {doneCount === 0 ? 'Start' : 'Next task'}
            <small>{next.title}</small>
          </button>
        ) : (
          <>
            {onExtra && (
              <button type="button" className="btn primary big" onClick={onExtra}>
                Mixed quiz
                <small>A mixed quiz of everything</small>
              </button>
            )}
            {onPractise && <button type="button" className="btn ghost" onClick={onPractise}>More practice</button>}
          </>
        )}
      </section>

      {ahead && (
        <section className="card ahead-card" aria-labelledby="ahead-h">
          <div className="card-top">
            <span className="card-kicker">Tomorrow · {formatShort(ahead.date)}</span>
            <span className="count-chip">{ahead.items.filter((t) => t.done).length} of {ahead.items.length} done</span>
          </div>
          <h2 id="ahead-h">{ahead.label}</h2>
          <p className="muted small">Open now: you can start tomorrow's work today.</p>
          <ol className="tasks" aria-label="Tomorrow's tasks">
            {ahead.items.map((t, i) => (
              <li key={t.id}>
                <button type="button" className={t.done ? 'task done-ahead' : 'task'} onClick={t.start}>
                  <span className="task-num" aria-hidden="true">{t.done ? '✓' : i + 1}</span>
                  <span className="task-text"><strong>{t.title}</strong><small>{t.done ? 'Done · tap to do it again' : t.detail}</small></span>
                  <span className="chev" aria-hidden="true">›</span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}

      {(pack.lessons?.length ?? 0) > 0 && onPractise && (
        <button type="button" className="card link-card" onClick={onPractise}>
          <span className="link-icon" aria-hidden="true">📚</span>
          <span>
            <strong>Lessons and extra practice</strong>
            <span className="muted">Read a lesson again any time, step by step.</span>
          </span>
          <span className="chev" aria-hidden="true">›</span>
        </button>
      )}

      {badges.length > 0 && (
        <section className="card" aria-labelledby="badges-h">
          <div className="card-top">
            <h2 id="badges-h">My badges</h2>
            <span className="count-chip">{earnedCount} of {badges.length}</span>
          </div>
          {fresh.length > 0 && (
            <p className="badge-new" role="status">
              {/* A few are named; a long list is just counted, and each one carries a "New" mark below. */}
              🎉 {fresh.length === 1 ? 'New badge' : `${fresh.length} new badges`}
              {fresh.length <= 3
                ? `: ${badges.filter((b) => fresh.includes(b.id)).map((b) => b.title).join(', ')}`
                : '! You earned them with the work you have already done.'}
            </p>
          )}
          <ul className="badges">
            {[...badges.filter((b) => b.earned), ...badges.filter((b) => !b.earned)].map((b) => (
              <li key={b.id} className={b.earned ? (fresh.includes(b.id) ? 'badge-item earned fresh' : 'badge-item earned') : 'badge-item'}>
                <span className="badge-icon" aria-hidden="true">{b.earned ? b.icon : '🔒'}</span>
                <span className="badge-title">{b.title}</span>
                <span className="sr-only">{b.earned ? 'Earned' : `Not yet. ${b.how}`}</span>
              </li>
            ))}
          </ul>
          {nextBadge
            ? <p className="muted small"><strong>Next badge: {nextBadge.title}.</strong> {nextBadge.how}</p>
            : <p className="muted small"><strong>You have every badge.</strong> Well done!</p>}
        </section>
      )}

      {showGuideHint && (
        <button type="button" className="card link-card tint-accent" onClick={onGuide}>
          <span className="link-icon" aria-hidden="true">📖</span>
          <span>
            <strong>New here? How to get ready</strong>
            <span className="muted">{pack.journey ? "How your daily journey works. One minute to read." : "Eight steps to use these days well. One minute to read."}</span>
          </span>
          <span className="chev" aria-hidden="true">›</span>
        </button>
      )}

      <section className="card" aria-labelledby="plan-h">
        <h2 id="plan-h">The plan</h2>
        <ol className="plan">
          {pack.plan.map((d) => {
            const date = addDays(pack.date, d.day);
            const state = date === today ? 'now' : date < today ? 'past' : 'next';
            const done = daysDone.includes(date);
            return (
              <li key={d.day} className={done ? `${state} finished` : state}>
                <span className="plan-date">{formatShort(date)}</span>
                <span className="plan-label">{d.label}{done && <span className="plan-tick"> ✓<span className="sr-only"> finished</span></span>}</span>
              </li>
            );
          })}
          <li className={pack.date === today ? 'now' : pack.date < today ? 'past' : 'next'}>
            <span className="plan-date">{formatShort(pack.date)}</span>
            <span className="plan-label">Exam day: a three-minute warm-up</span>
          </li>
        </ol>
      </section>

      <section className="card" aria-labelledby="ready-h">
        <h2 id="ready-h">How ready am I?</h2>
        <ul className="topics">
          {pack.topics.map((t) => {
            const pct = topicReadiness(t, progress);
            return (
              <li key={t.id}>
                <div className="topic-line">
                  <span>{t.short}</span>
                  <span className={pct >= READY_AT ? 'pct ready' : 'pct'}>{pct >= READY_AT ? '✓ ' : ''}{pct}%</span>
                </div>
                <div className="meter"><div className={pct >= READY_AT ? 'meter-fill ready' : 'meter-fill'} style={{ width: `${pct}%` }} /></div>
              </li>
            );
          })}
        </ul>
        <p className="muted small">
          {seenCount(all, progress)} of {things} things to know tried. Each one counts as fully learned once it has been
          right on three different days, so the ring grows day by day. On the last day every round counts.
          The exam-morning warm-up adds the last {WARM_UP_SHARE}%. A topic is ready at {READY_AT}%.
        </p>
      </section>

      <p className="muted small center">Your progress is saved on this phone only.</p>
      <button type="button" className="text-link" onClick={onParent}>For parents</button>
    </>
  );
}

/**
 * The free day's cards (History, Jenia 5 Dec): the teacher's own questions on the front, the answer on the back.
 * Only for reading: nothing here is marked or counted in the ring.
 */
function ReviewCards({ review, packId }: { review: NonNullable<Pack['review']>; packId: string }) {
  const key = `review-known:${packId}`;
  const [open, setOpen] = useState<Set<number>>(new Set());
  // Her own marks for these cards: kept on this phone, separate from the ring (Jenia, 5 Dec: "its own scale").
  const [known, setKnown] = useState<Record<number, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? '{}') as Record<number, boolean>; } catch { return {}; }
  });
  const mark = (i: number, ok: boolean) => {
    play(ok ? 'right' : 'almost');
    setKnown((k) => {
      const n = { ...k, [i]: ok };
      try { localStorage.setItem(key, JSON.stringify(n)); } catch { /* private mode: the score just is not kept */ }
      return n;
    });
  };
  const flip = (i: number) => {
    play('almost');
    setOpen((o) => { const n = new Set(o); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  };
  const total = review.items.length;
  const knownCount = review.items.filter((_, i) => known[i]).length;
  return (
    <div className="review-list">
      <h3>{review.title}</h3>
      <p className="muted small">{review.intro}</p>
      <div className="review-score" role="img" aria-label={`Question cards: ${knownCount} of ${total} known`}>
        <div className="review-score-top"><strong>Question cards</strong><span>{knownCount} of {total} known</span></div>
        <div className="review-bar"><div style={{ width: `${Math.round((knownCount / total) * 100)}%` }} /></div>
        <p className="muted small">This score is only for these cards. It is not part of your ring.</p>
      </div>
      <ol>
        {review.items.map((r, i) => (
          <li key={r.q}>
            <div className={`review-card${open.has(i) ? ' open' : ''}${known[i] ? ' known' : ''}`}>
              <button type="button" className="review-front" onClick={() => flip(i)} aria-expanded={open.has(i)}>
                <span className="review-num">{i + 1} / {total}{known[i] ? ' · ✓ known' : known[i] === false ? ' · not yet' : ''}</span>
                <strong>{r.q}</strong>
                {open.has(i)
                  ? <span className="review-answer">{r.a}</span>
                  : <span className="review-hint">Say your answer, then tap to see the answer</span>}
              </button>
              <div className="review-say">
                <SayIt text={r.q} label="Question" />
                {open.has(i) && <SayIt text={r.a} label="Answer" />}
              </div>
              {open.has(i) && (
                <div className="review-marks">
                  <button type="button" className={`btn small${known[i] ? ' primary' : ''}`} onClick={() => mark(i, true)}>✓ I knew it</button>
                  <button type="button" className={`btn small${known[i] === false ? ' primary' : ''}`} onClick={() => mark(i, false)}>Not yet</button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * "My report checklist": the task sheet's and rubric's requirements as tick boxes for her own report.
 * The ticks are kept on this phone; nothing is marked and nothing counts in the ring. No example answers.
 */
function ReportChecklist({ checklist, packId, open }: { checklist: NonNullable<Pack['checklist']>; packId: string; open: boolean }) {
  const key = `checklist:${packId}`;
  const [ticked, setTicked] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem(key) ?? '{}') as Record<string, boolean>; } catch { return {}; }
  });
  const toggle = (item: string) => {
    setTicked((t) => {
      const n = { ...t, [item]: !t[item] };
      if (n[item]) play('right');
      try { localStorage.setItem(key, JSON.stringify(n)); } catch { /* private mode: the ticks just are not kept */ }
      return n;
    });
  };
  const all = checklist.groups.flatMap((g) => g.items);
  const done = all.filter((i) => ticked[i]).length;
  return (
    <details className="review-list report-checklist" open={open}>
      <summary><strong>📝 {checklist.title}</strong> <span className="muted small">{done} of {all.length} ticked</span></summary>
      <p className="muted small">{checklist.intro}</p>
      {checklist.groups.map((g) => (
        <div key={g.title}>
          <h3 className="checklist-group">{g.title}</h3>
          <ul className="checklist">
            {g.items.map((item) => (
              <li key={item}>
                <label className={ticked[item] ? 'ticked' : undefined}>
                  <input type="checkbox" checked={!!ticked[item]} onChange={() => toggle(item)} />
                  <span>{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {done > 0 && (
        <button type="button" className="text-link" onClick={() => { setTicked({}); try { localStorage.removeItem(key); } catch { /* ignore */ } }}>
          Clear all ticks
        </button>
      )}
    </details>
  );
}

/**
 * The band ladder: the same kind of answer at each band, on other experiments. She taps two bands to
 * compare them (the lower and the top band at first). Only for reading: nothing is marked.
 */
function BandLadder({ ladder }: { ladder: NonNullable<Pack['ladder']> }) {
  return (
    <details className="review-list band-ladder">
      <summary><strong>🪜 {ladder.title}</strong></summary>
      <p className="muted small">{ladder.intro}</p>
      {ladder.strands.map((s) => <LadderStrand key={s.strand} strand={s} bands={ladder.bands} />)}
    </details>
  );
}

function LadderStrand({ strand, bands }: { strand: NonNullable<Pack['ladder']>['strands'][number]; bands: string[] }) {
  const top = bands.length - 1;
  const [shown, setShown] = useState<number[]>([1, top]);
  const tap = (i: number) => {
    play('almost');
    setShown((cur) => (cur.includes(i) ? (cur.length > 1 ? cur.filter((x) => x !== i) : cur) : [...cur, i].slice(-2)).sort((a, b) => a - b));
  };
  return (
    <section className="ladder-strand">
      <h3>{strand.strand}</h3>
      <div className="ladder-bands" role="group" aria-label={`Bands to compare: ${strand.strand}`}>
        {bands.map((b, i) => (
          <button key={b} type="button" className={shown.includes(i) ? 'on' : undefined} aria-pressed={shown.includes(i)} onClick={() => tap(i)}>{b}</button>
        ))}
      </div>
      {shown.map((i) => (
        <div key={i} className={`ladder-level${i === top ? ' top' : ''}`}>
          <div className="band">Band {bands[i]}</div>
          <div className="rubric">Rubric: {strand.rubric[i]}</div>
          <p>{strand.levels[i]}</p>
        </div>
      ))}
    </section>
  );
}
