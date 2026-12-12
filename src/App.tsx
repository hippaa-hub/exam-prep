import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DateKey, Item, ItemId, Pack, TopicId } from './content/types';
import { ARGUMENT_CHECKLIST } from './content/types';
import { allItemsOf, conceptOf, gameOf, glossaryOf, itemsOf } from './content/types';
import { addDays, dateKeyOf } from './engine/dates';
import { isTopic, RESUME_MS, startNote, stopNote, testNote } from './engine/notify';
import { isSprint, occasionFor, pickPack, planFor, type SessionKind } from './engine/plan';
import { applyAnswer, applyLook, migrateProgress, mistakeIds, type ConceptProgress, type Outcome } from './engine/progress';
import { packRing } from './engine/ring';
import { dayReports, reportMessage } from './engine/report';
import { POINTS_FIXED_MISTAKE, POINTS_SESSION } from './engine/rewards';
import { buildFixSession, buildGlossarySession, buildLateSession, buildPracticeSession, buildTodaySession, dueToday, GLOSSARY_IN_MIX, lastDaySize, roundSize, type RunSummary } from './engine/session';
import { badgesFor } from './engine/rewards';
import { AHEAD_TASK, ARGUMENT_TASK, GLOSSARY_TASK, LATE_TASK, dayFinished, gameTaskId, learnTaskId, mockTaskId, nextTask, tableTaskId, tasksFor, type LessonInfo, type Task } from './engine/tasks';
import { LearnScreen } from './ui/LearnScreen';
import { ToolkitScreen } from './ui/ToolkitScreen';
import { MathsMockScreen } from './ui/MathsMockScreen';
import { pickPart1 } from './engine/mathsMock';
import { addStudyTime, creditSeconds, QUESTION_CAP_SECONDS, secondsOn, TABLE_CAP_SECONDS, WRITTEN_CAP_SECONDS } from './engine/time';
import { mockScore, nextArgument, outcomeOfMockAnswer, type MockResult } from './engine/writing';
import { packs as allPacks } from './packs';
import { emptyPackSave, emptySaved, idbStore, type PackSave, type Saved, type Store } from './storage/db';
import { ntfyPublish, type Publish } from './storage/notify';
import { ArgumentList } from './ui/ArgumentList';
import { ArgumentScreen } from './ui/ArgumentScreen';
import { Guide } from './ui/Guide';
import { Home, type AheadDay } from './ui/Home';
import { Mistakes } from './ui/Mistakes';
import { MockScreen } from './ui/MockScreen';
import { Parent } from './ui/Parent';
import { ParentGate } from './ui/ParentGate';
import { Practise } from './ui/Practise';
import { SessionScreen } from './ui/SessionScreen';
import { setMuted } from './ui/sound';
import { setAnswerLanguage } from './ui/speech';
import { learnSpanishWords } from './ui/SayEs';
import { TabBar, type Tab } from './ui/TabBar';
import { TableScreen } from './ui/TableScreen';
import { WorldScreen } from './ui/adventure/WorldScreen';
import { GamesTab } from './ui/adventure/GamesTab';
import { playTaskId } from './content/adventure';
import { BONUS_TASK, bonusConcepts, buildBonusSession, buildCluesSession, buildExplainSession, journeyCeiling, cluesSize, CLUES_TASK, EXPLAIN_TASK, journeyLabel, journeyTasks, mockToday, worldsDue } from './engine/journey';

export interface SessionSpec {
  kind: SessionKind;
  title: string;
  topics: TopicId[];
  ids: ItemId[];
  /** Offer "Another round" at the end. */
  again?: () => void;
  /** Which of today's tasks this is, if any. */
  task?: string;
  /** Started from today's task list: the summary then offers the next task. */
  guided?: boolean;
  /** An extra round started from Home: "Done" goes back to Home, not to the More practice page. */
  fromHome?: boolean;
}

type View =
  | { name: 'tab'; tab: Tab }
  | { name: 'parent'; key: number }
  | { name: 'session'; spec: SessionSpec; key: number }
  | { name: 'table'; group: string; key: number; guided: boolean }
  | { name: 'arguments' }
  | { name: 'argument'; id: string; key: number; guided: boolean }
  | { name: 'mock'; id: string; key: number; guided: boolean; part1?: ItemId[] }
  | { name: 'learn'; topic: string; key: number; guided: boolean }
  | { name: 'toolkit'; from: Tab }
  | { name: 'world'; id: string; key: number; guided: boolean };

/** For looking at another day without waiting for it: add ?today=2026-11-17 to the address. */
function previewDay(): string | null {
  const d = new URLSearchParams(window.location.search).get('today');
  return d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
}

interface AppProps {
  store?: Store;
  packs?: Pack[];
  now?: () => Date;
  /** Sends a notification to the parent's phone. Only used once a parent has turned notifications on. */
  publish?: Publish;
}

export function App({ store = idbStore, packs = allPacks, now = () => new Date(), publish = ntfyPublish }: AppProps) {
  const [saved, setSaved] = useState<Saved | null>(null);
  const [preview] = useState(previewDay);
  const [today, setToday] = useState(() => preview ?? dateKeyOf(now()));
  // The time of day, so that an hour after a test starts the app moves on to the next test (Pack.time).
  const hhmm = () => { const d = now(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const [clock, setClock] = useState(hhmm);
  useEffect(() => {
    if (preview) return undefined;
    const tick = () => setClock(hhmm());
    const timer = window.setInterval(tick, 60_000);
    document.addEventListener('visibilitychange', tick);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', tick); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview]);
  const [view, setView] = useState<View>({ name: 'tab', tab: 'home' });
  const savedRef = useRef<Saved | null>(null);
  const nextKey = useRef(1);
  /** When the current question came up, for the study-time counter. */
  const lastTick = useRef(0);
  /** One stretch of studying, from opening a task until she finishes the day or leaves the app. */
  const sitting = useRef<{ day: DateKey; startSeconds: number; hiddenAt?: number } | null>(null);
  /** The day's report as of the last render, for the notification sent when the app is left. */
  const reportRef = useRef('');

  // Load saved progress once. Opening the app with ?reset at the end of the address wipes it.
  useEffect(() => {
    let alive = true;
    (async () => {
      if (new URLSearchParams(window.location.search).has('reset')) {
        await store.clear();
        window.history.replaceState(null, '', window.location.pathname);
      }
      let loaded = (await store.load()) ?? emptySaved();
      // Opening the app with ?parent-reset at the end of the address forgets the parent code (and nothing else).
      if (new URLSearchParams(window.location.search).has('parent-reset')) {
        const { parentPin: _forgotten, ...settings } = loaded.settings;
        loaded = { ...loaded, settings };
        await store.save(loaded);
        window.history.replaceState(null, '', window.location.pathname);
      }
      // Things to know that were merged in an update keep their progress under the new name.
      for (const p of packs) {
        const ps = loaded.packs[p.id];
        if (ps && p.conceptAliases) {
          const progress = migrateProgress(ps.progress, p.conceptAliases);
          if (progress !== ps.progress) loaded = { ...loaded, packs: { ...loaded.packs, [p.id]: { ...ps, progress } } };
        }
      }
      if (!alive) return;
      savedRef.current = loaded;
      setSaved(loaded);
    })();
    return () => { alive = false; };
  }, [store, packs]);

  // If the app is left open overnight, notice the new day when she comes back to it.
  useEffect(() => {
    if (preview) return; // a previewed day stays put
    const refresh = () => setToday(dateKeyOf(now()));
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [now, preview]);

  const commit = useCallback((next: Saved) => {
    savedRef.current = next;
    setSaved(next);
    void store.save(next);
  }, [store]);

  const pack = useMemo(() => pickPack(packs, today, preview ? undefined : clock), [packs, today, preview, clock]);
  // The tests still to come in this app, from the one Home is about onwards (for the list on Home).
  const week = useMemo(() => (pack
    ? packs.filter((p) => p.subject === pack.subject && p.date >= pack.date && p.date <= addDays(pack.date, 14))
      .filter((p) => p.date > pack.date || p.id === pack.id || (p.time ?? '') > (pack.time ?? ''))
      .sort((x, y) => (x.date + (x.time ?? '')).localeCompare(y.date + (y.time ?? '')))
      .map((p) => ({ id: p.id, title: p.title, date: p.date, time: p.time }))
    : []), [packs, pack]);
  // The microphone and the reading voice follow the pack's language (Spanish for the Spanish pack).
  setAnswerLanguage(pack?.language);
  useMemo(() => learnSpanishWords(pack), [pack]);

  // The sound switch is saved with her settings.
  const soundsOff = saved?.settings.muted ?? false;
  useEffect(() => setMuted(soundsOff), [soundsOff]);

  const updatePack = useCallback((packId: string, change: (p: PackSave) => PackSave) => {
    const cur = savedRef.current;
    if (!cur) return;
    const before = cur.packs[packId] ?? emptyPackSave();
    commit({ ...cur, packs: { ...cur.packs, [packId]: change(before) } });
  }, [commit]);

  // ---- Notifications for a parent's phone (off unless a channel is set in the parent view) ----
  const topic = saved?.settings.notifyTopic;
  const studying = view.name === 'session' || view.name === 'table' || view.name === 'argument' || view.name === 'mock' || view.name === 'learn';
  const viewKey = 'key' in view ? view.key : 0;
  const packId = pack?.id;
  /** What the listeners below need, as it is right now. */
  const live = useRef<{ topic?: string; studying: boolean; today: DateKey; what?: string; seconds: () => number }>({ studying, today, seconds: () => 0 });
  live.current = {
    topic,
    studying,
    today,
    what: view.name === 'session' ? view.spec.title
      : view.name === 'table' ? `Table: ${view.group}`
      : view.name === 'argument' ? 'Argument Builder'
      : view.name === 'mock' ? 'Mock exam'
      : view.name === 'learn' ? 'Lesson' : undefined,
    seconds: () => secondsOn(savedRef.current?.packs[packId ?? '']?.studyTime, today),
  };

  /** She opened a task: tell the parent once, and remember where the study clock stood. */
  const beginSitting = useCallback(() => {
    const l = live.current;
    if (!isTopic(l.topic) || sitting.current) return;
    sitting.current = { day: l.today, startSeconds: l.seconds() };
    void publish(l.topic, startNote(now(), l.today, l.what));
  }, [publish, now]);

  /** Send the report for the sitting that is open, if any. */
  const reportSitting = useCallback((kind: 'finished' | 'stopped') => {
    const l = live.current;
    const s = sitting.current;
    if (!isTopic(l.topic) || !s) return;
    const sat = s.day === l.today ? l.seconds() - s.startSeconds : 0;
    void publish(l.topic, stopNote(kind, now(), l.today, sat, reportRef.current));
  }, [publish, now]);

  // A task was opened.
  useEffect(() => {
    if (studying) beginSitting();
  }, [studying, viewKey, topic, beginSitting]);

  // The last task of the day was finished: send the report straight away.
  const dayDone = !!packId && (saved?.packs[packId]?.daysDone ?? []).includes(today);
  const wasDone = useRef<boolean | null>(null);
  useEffect(() => {
    if (!saved) return;
    if (wasDone.current === false && dayDone && sitting.current) {
      reportSitting('finished');
      sitting.current = null;
    }
    wasDone.current = dayDone;
  }, [saved, dayDone, reportSitting]);

  // She left the app (closed it, switched away, or the screen locked): send the report.
  // Coming back within a few minutes continues the same sitting quietly.
  useEffect(() => {
    const onHide = () => {
      const s = sitting.current;
      if (!s || s.hiddenAt !== undefined) return;
      reportSitting('stopped');
      s.hiddenAt = now().getTime();
    };
    const onShow = () => {
      const s = sitting.current;
      if (!s || s.hiddenAt === undefined) return;
      if (now().getTime() - s.hiddenAt < RESUME_MS) {
        s.hiddenAt = undefined;
        return;
      }
      sitting.current = null;
      if (live.current.studying) beginSitting();
    };
    const onVisibility = () => (document.visibilityState === 'hidden' ? onHide() : onShow());
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onHide);
    window.addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onHide);
      window.removeEventListener('pageshow', onShow);
    };
  }, [now, beginSitting, reportSitting]);

  const go = useCallback((v: View) => {
    if (v.name === 'session' || v.name === 'table' || v.name === 'world') lastTick.current = now().getTime(); // start the clock
    setView(v);
    window.scrollTo(0, 0);
  }, [now]);
  const goTab = useCallback((tab: Tab) => {
    go({ name: 'tab', tab });
    // Opening the Guide once is enough for Home to stop pointing at it.
    const cur = savedRef.current;
    if (tab === 'guide' && cur && !cur.settings.guideSeen) commit({ ...cur, settings: { ...cur.settings, guideSeen: true } });
  }, [go, commit]);

  if (!saved || !pack) {
    return <div className="loading" role="status">{pack ? 'Loading…' : 'No exam packs yet.'}</div>;
  }

  const save = saved.packs[pack.id] ?? emptyPackSave();
  const progress = save.progress;
  const plan = planFor(pack, save.sessions, today);
  const mistakes = mistakeIds(pack, progress);
  const byId = new Map<ItemId, Item>(allItemsOf(pack).map((it) => [it.id, it]));
  /** The stamp right answers are recorded under: the day, or on the last day the round (see occasionFor). */
  const stamp = () => occasionFor(plan, (savedRef.current?.packs[pack.id] ?? emptyPackSave()).sessions, today);
  const when = occasionFor(plan, save.sessions, today);

  /** Save one answer straight away, so nothing is lost if the app is closed mid-session. */
  const answer = (
    id: ItemId, outcome: Outcome, credit = true, countTime = true, dontKnow = false, helped = false,
  ): { progress: ConceptProgress; fixed: boolean } => {
    const concept = conceptOf(byId.get(id)!);
    const before = (savedRef.current?.packs[pack.id] ?? emptyPackSave()).progress[concept];
    // "I don't know yet" about something she has never met is a first look, not a mistake:
    // it is recorded as seen, stays at level 0 and does not go to Fix My Mistakes.
    const firstLook = dontKnow && (before?.seen ?? 0) === 0;
    // On exam morning a miss takes nothing away: there is no time left to win a level back.
    const after = plan.phase === 'exam-day' && outcome !== 'right'
      ? applyLook(before, stamp(), id)
      : applyAnswer(before, firstLook ? 'almost' : outcome, stamp(), id, credit, isSprint(plan), helped);
    const fixed = before?.fix !== undefined && after.fix === undefined;
    // Study time: the time since the last answer, ignoring long pauses.
    const tick = now().getTime();
    const cap = view.name === 'table' ? TABLE_CAP_SECONDS : byId.get(id)?.type === 'short' ? WRITTEN_CAP_SECONDS : QUESTION_CAP_SECONDS;
    const studied = countTime ? creditSeconds(tick - lastTick.current, cap) : 0;
    lastTick.current = tick;
    updatePack(pack.id, (p) => ({
      ...p,
      studyTime: addStudyTime(p.studyTime, today, studied),
      progress: { ...p.progress, [concept]: after },
      points: p.points + (fixed ? POINTS_FIXED_MISTAKE : 0),
    }));
    return { progress: after, fixed };
  };

  /** A game answer (first try only): counts for its thing to know like any other answer. */
  const answerGame = (concept: string, id: string, right: boolean) => {
    const before = (savedRef.current?.packs[pack.id] ?? emptyPackSave()).progress[concept];
    const after = plan.phase === 'exam-day' && !right
      ? applyLook(before, stamp(), id)
      : applyAnswer(before, right ? 'right' : 'wrong', stamp(), id, true, isSprint(plan));
    const fixed = before?.fix !== undefined && after.fix === undefined;
    const tick = now().getTime();
    const studied = creditSeconds(tick - lastTick.current, TABLE_CAP_SECONDS);
    lastTick.current = tick;
    updatePack(pack.id, (p) => ({
      ...p,
      studyTime: addStudyTime(p.studyTime, today, studied),
      progress: { ...p.progress, [concept]: after },
      points: p.points + (fixed ? POINTS_FIXED_MISTAKE : 0),
    }));
  };
  const openWorld = (id: string, guided = false) => go({ name: 'world', id, key: nextKey.current++, guided });
  const finishWorld = (id: string, right: number, total: number, stars: number, points: number) => {
    updatePack(pack.id, (p) => {
      const old = p.worlds?.[id];
      return { ...p, points: p.points + points, worlds: { ...(p.worlds ?? {}), [id]: { best: Math.max(old?.best ?? 0, stars), plays: (old?.plays ?? 0) + 1 } } };
    });
    finish({ kind: 'practice', topics: [], task: playTaskId(id) }, { asked: total, firstTimeRight: right, missed: [] });
  };

  const all = itemsOf(pack);
  /** The lesson for a topic, as the task list shows it. The lesson she missed in class says so. */
  const lessonInfo = (topic: string): LessonInfo | undefined => {
    const lesson = pack.lessons?.find((l) => l.topic === topic);
    if (!lesson) return undefined;
    const minutes = Math.max(3, Math.round(lesson.cards.length * 1.5));
    return {
      title: pack.catchUp === topic ? `Catch up: the lesson you missed (${lesson.title})` : `Learn: ${lesson.title}`,
      detail: `${lesson.cards.length} Learn cards · about ${minutes} min`,
      tip: pack.catchUp === topic
        ? `You missed this lesson, so start here. ${lesson.blurb} Tap "Next step" to see each step and why it works.`
        : `${lesson.blurb} Tap "Next step" to see each step and why it works.`,
    };
  };
  const due = dueToday(pack, progress, plan, when);
  const glossary = glossaryOf(pack);
  const wordsInMix = glossary.length ? GLOSSARY_IN_MIX : 0;
  const lateLeft = buildLateSession(pack, progress).length;
  const mockMinutes = (pack.mocks ?? []).find((m) => m.id === plan.mock)?.minutes ?? 35;
  /** A pack with a daily journey shows only the journey's tasks until exam day (engine/journey.ts). */
  const journeyOn = (pl: typeof plan) => !!pack.journey && pl.phase !== 'exam-day' && pl.phase !== 'past';
  const tasks = journeyOn(plan)
    ? journeyTasks(pack, plan, save.sessions, today, progress)
    : tasksFor(plan, save.sessions, today, due, mistakes.length, wordsInMix, lateLeft, mockMinutes, lessonInfo, { round: roundSize(pack), lastDay: lastDaySize(pack) });
  const upcoming = nextTask(tasks);
  const finished = dayFinished(tasks);
  // The day's report, kept ready for the notification to a parent's phone.
  reportRef.current = reportMessage({
    today,
    reports: dayReports(pack, save.sessions, save.studyTime, save.daysDone ?? [], today),
    tasksDone: tasks.filter((t) => t.done).length,
    tasksTotal: tasks.length,
    ready: packRing(pack, progress, save.sessions),
    daysToGo: plan.daysToGo,
  });

  const finish = (spec: Pick<SessionSpec, 'kind' | 'topics' | 'task'>, summary: RunSummary) => {
    updatePack(pack.id, (p) => {
      const sessions = [...p.sessions, {
        date: today, kind: spec.kind, topics: spec.topics, asked: summary.asked, firstTimeRight: summary.firstTimeRight,
        task: spec.task,
      }];
      // Was that the last task of the day? Then today's preparation is finished.
      const planNow = planFor(pack, sessions, today);
      const tasksNow = journeyOn(planNow)
        ? journeyTasks(pack, planNow, sessions, today, p.progress)
        : tasksFor(planNow, sessions, today, dueToday(pack, p.progress, planNow, occasionFor(planNow, sessions, today)), mistakeIds(pack, p.progress).length, wordsInMix, buildLateSession(pack, p.progress).length, mockMinutes, lessonInfo, { round: roundSize(pack), lastDay: lastDaySize(pack) });
      const daysDone = p.daysDone ?? [];
      return {
        ...p,
        sessions,
        points: p.points + POINTS_SESSION,
        daysDone: dayFinished(tasksNow) && !daysDone.includes(today) ? [...daysDone, today] : daysDone,
      };
    });
  };

  /** She left the app while a question was waiting: counted per day, for the parent view. */
  const noteLeft = () => updatePack(pack.id, (p) => ({
    ...p, leftDuring: { ...(p.leftDuring ?? {}), [today]: (p.leftDuring?.[today] ?? 0) + 1 },
  }));

  const open = (spec: SessionSpec) => go({ name: 'session', spec, key: nextKey.current++ });
  const currentSave = () => savedRef.current?.packs[pack.id] ?? emptyPackSave();

  /** A round of today's questions. With `guided`, it is one of today's tasks; without, it is extra practice. */
  const startToday = (guided = false) => {
    const rounds = currentSave().sessions.filter((s) => s.kind === 'today' && s.date === today).length;
    // On the last day the rounds after the first ask what is not full yet: more questions, and no new glossary words.
    const later = isSprint(plan) && rounds >= 1;
    // The later rounds of the last day ask everything that is not full yet, not only the day's new topics.
    const ids = buildTodaySession(pack, currentSave().progress, later ? { ...plan, topics: [] } : plan, stamp(), Math.random, later ? lastDaySize(pack) : roundSize(pack), !later);
    const number = Math.min(rounds + 1, isSprint(plan) ? 3 : 2);
    const title = plan.phase === 'exam-day' ? 'Warm-up' : guided ? `Round ${number}` : 'Extra practice';
    const task = plan.phase === 'exam-day' ? 'warm-up' : `round-${number}`;
    open({ kind: 'today', title, topics: plan.topics, ids, task, guided, again: guided ? undefined : () => startToday(false) });
  };
  /** The last day's first task: the questions added after the slide-by-slide check. */
  const startLate = () => {
    const ids = buildLateSession(pack, currentSave().progress);
    if (ids.length > 0) open({ kind: 'practice', title: 'New questions', topics: [], ids, task: LATE_TASK, guided: true });
  };
  /** Yesterday's clues: quick questions about earlier days, mistakes first. A longer set on a mock-test day. */
  const startClues = () => {
    const ids = buildCluesSession(pack, currentSave().progress, today, cluesSize(pack, !!mockToday(pack, today)));
    if (ids.length > 0) open({ kind: 'practice', title: "Yesterday's clues", topics: [], ids, task: CLUES_TASK, guided: true });
  };
  /** The optional bonus round: quick questions on what she has met and not yet got right today. */
  const startBonus = () => {
    const ids = buildBonusSession(pack, currentSave().progress, stamp());
    if (ids.length > 0) open({ kind: 'practice', title: 'Bonus round', topics: [], ids, task: BONUS_TASK, guided: true });
  };
  /** Explain it like the test: written answers about the worlds of today. */
  const startExplain = () => {
    const sessionsNow = currentSave().sessions;
    const worlds = [...new Set([...worldsDue(pack, sessionsNow, today), ...sessionsNow.filter((x) => x.date === today && x.task?.startsWith('play:')).map((x) => x.task!.slice(5))])];
    const ids = buildExplainSession(pack, worlds, currentSave().progress);
    if (ids.length > 0) open({ kind: 'practice', title: 'Explain it like the test', topics: [], ids, task: EXPLAIN_TASK, guided: true });
  };
  const startFix = (guided = false) => {
    const ids = buildFixSession(pack, currentSave().progress);
    if (ids.length > 0) open({ kind: 'fix', title: 'Fix My Mistakes', topics: [], ids, task: 'fix', guided });
  };
  const startPractice = (title: string, pool: Item[], task?: string, guided = false) => {
    const start = () => {
      const ids = buildPracticeSession(pool, currentSave().progress, stamp());
      if (ids.length > 0) open({ kind: 'practice', title, topics: [], ids, task, guided, again: guided ? undefined : start });
    };
    start();
  };
  /** An optional round of glossary words (Part 2): half words she has met before, half new ones. */
  const startGlossary = (fromHome = false) => {
    const start = () => {
      const ids = buildGlossarySession(glossary, currentSave().progress, stamp(), Math.random, undefined, pack.glossaryLast);
      if (ids.length > 0) open({ kind: 'practice', title: 'Glossary words', topics: [], ids, task: GLOSSARY_TASK, fromHome, again: start });
    };
    start();
  };
  const openTable = (group: string, guided = false) => go({ name: 'table', group, key: nextKey.current++, guided });

  /** Time spent on long writing (arguments, the mock exam), counted by the screen's own clock. */
  const addTime = (seconds: number) => updatePack(pack.id, (p) => ({ ...p, studyTime: addStudyTime(p.studyTime, today, seconds) }));
  const saveDraft = (key: string, text: string[]) => updatePack(pack.id, (p) => ({ ...p, drafts: { ...p.drafts, [key]: text } }));
  const dropDraft = (p: PackSave, key: string): PackSave['drafts'] => {
    const { [key]: _done, ...rest } = p.drafts ?? {};
    return rest;
  };

  const openArgument = (id: string, guided = false) => go({ name: 'argument', id, key: nextKey.current++, guided });
  const openMock = (id: string, guided = false) => {
    const mock = pack.mocks?.find((m) => m.id === id);
    // A maths mock picks its Part 1 questions fresh each time: versions she has not met recently.
    const part1 = mock?.maths ? pickPart1(pack, mock.maths, currentSave().progress) : undefined;
    go({ name: 'mock', id, key: nextKey.current++, guided, part1 });
  };
  const openLearn = (topic: string, guided = false) => go({ name: 'learn', topic, key: nextKey.current++, guided });
  const lessonDraftKey = (topic: string) => learnTaskId(topic);

  const finishArgument = (id: string, boxes: string[], ticks: boolean[]) => {
    updatePack(pack.id, (p) => ({ ...p, writing: { ...p.writing, [id]: { date: today, boxes, ticks } }, drafts: dropDraft(p, id) }));
    const all = ticks.filter(Boolean).length === ARGUMENT_CHECKLIST.length;
    finish({ kind: 'practice', topics: [], task: ARGUMENT_TASK }, { asked: 1, firstTimeRight: all ? 1 : 0, missed: [] });
  };

  const finishMock = (id: string, result: MockResult) => {
    // Part A answers count like any other answer: right ones earn a level, missed ones go to Fix My Mistakes.
    for (const a of result.partA) answer(a.id, outcomeOfMockAnswer(byId, a), true, false);
    updatePack(pack.id, (p) => ({ ...p, mockResults: { ...p.mockResults, [id]: result }, drafts: dropDraft(p, id) }));
    const score = mockScore(result, byId);
    finish({ kind: 'practice', topics: [], task: mockTaskId(id) }, {
      asked: score.partATotal + result.partB.length, firstTimeRight: score.partARight, missed: [],
    });
  };

  const startTask = (task: Task) => {
    if (task.id === LATE_TASK) startLate();
    else if (task.kind === 'round' || task.kind === 'warm-up') startToday(true);
    else if (task.kind === 'game') startPractice(task.title, all.filter((it) => gameOf(it) === task.game), task.id, true);
    else if (task.kind === 'table' && task.group) openTable(task.group, true);
    else if (task.kind === 'fix') startFix(true);
    else if (task.kind === 'argument') {
      const q = nextArgument(pack, currentSave().writing);
      if (q) openArgument(q.id, true);
    } else if (task.kind === 'mock') openMock(task.id.replace(/^mock:/, ''), true);
    else if (task.kind === 'clues') startClues();
    else if (task.kind === 'explain') startExplain();
    else if (task.kind === 'learn' && task.topic) openLearn(task.topic, true);
    else if (task.kind === 'play' && task.world) openWorld(task.world, true);
  };
  const next = upcoming ? { title: upcoming.title, start: () => startTask(upcoming) } : undefined;

  /**
   * Tomorrow's work, open early (Jenia, 25 Nov: "so she can switch to the second day too").
   * The topics not on today's list, with their lessons, a practice round, and tomorrow's mock test.
   */
  const ahead: AheadDay | undefined = (() => {
    if (plan.daysToGo < 2 || plan.phase === 'past' || plan.phase === 'exam-day' || plan.topics.length === 0) return undefined;
    const tomorrow = addDays(today, 1);
    // Jenia, 25 Nov: tomorrow is mixed practice of everything, mostly the topics not on today's list,
    // with a few questions from today's topics (the review share of a round).
    const rest = pack.topics.filter((t) => !plan.topics.includes(t.id)).map((t) => t.id);
    if (rest.length === 0) return undefined;
    const done = save.sessions.filter((x) => x.date === today && x.task === AHEAD_TASK).length;
    const start = () => {
      const p = currentSave().progress;
      const ids = buildTodaySession(pack, p, { ...plan, topics: rest }, stamp(), Math.random, roundSize(pack), false);
      if (ids.length > 0) open({ kind: 'practice', title: 'Mixed practice', topics: [], ids, task: AHEAD_TASK, guided: true });
    };
    const names = pack.topics.filter((t) => rest.includes(t.id)).map((t) => t.short).join(', ');
    return {
      date: tomorrow,
      label: 'Mixed practice of everything',
      items: [{
        id: AHEAD_TASK, title: done > 0 ? 'Mixed practice: another round' : 'Mixed practice: everything',
        detail: done > 0 ? `${done} done · tap for another round` : `${roundSize(pack)} questions · mostly ${names}`,
        done: false, start,
      }],
    };
  })();

  if (view.name === 'argument') {
    const item = pack.arguments?.find((a) => a.id === view.id);
    if (item) {
      return (
        <ArgumentScreen
          key={view.key}
          item={item}
          draft={save.drafts?.[item.id]}
          onDraft={(boxes) => saveDraft(item.id, boxes)}
          onDone={(boxes, ticks) => finishArgument(item.id, boxes, ticks)}
          onTime={addTime}
          onExit={() => (view.guided ? goTab('home') : go({ name: 'arguments' }))}
          next={view.guided ? next : undefined}
          dayDone={view.guided && finished}
        />
      );
    }
  }

  if (view.name === 'toolkit') {
    return (
      <ToolkitScreen pack={pack} onExit={() => goTab(view.from)}
        onPractise={(topic) => {
          const t = pack.topics.find((x) => x.id === topic);
          if (t) startPractice(t.short, t.items);
        }} />
    );
  }

  if (view.name === 'learn') {
    const lesson = pack.lessons?.find((l) => l.topic === view.topic);
    if (lesson) {
      const key = lessonDraftKey(lesson.topic);
      return (
        <LearnScreen
          key={view.key}
          lesson={lesson}
          startAt={Math.max(0, lesson.cards.findIndex((c) => c.id === save.drafts?.[key]?.[1]))}
          onProgress={(i) => saveDraft(key, [String(i), lesson.cards[i]?.id ?? ''])}
          onDone={(tapsRight) => {
            updatePack(pack.id, (p) => ({ ...p, drafts: dropDraft(p, key) }));
            finish({ kind: 'practice', topics: [], task: key }, { asked: lesson.cards.length, firstTimeRight: tapsRight, missed: [] });
          }}
          onExit={() => goTab(view.guided || pack.journey ? 'home' : 'practise')}
          next={view.guided ? next : undefined}
          noPractice={!!pack.journey}
        />
      );
    }
  }

  if (view.name === 'arguments') {
    return (
      <ArgumentList questions={pack.arguments ?? []} writing={save.writing ?? {}} drafts={save.drafts ?? {}}
        onOpen={(id) => openArgument(id)} onExit={() => goTab('practise')} />
    );
  }

  if (view.name === 'mock') {
    const mock = pack.mocks?.find((m) => m.id === view.id);
    if (mock?.maths) {
      return (
        <MathsMockScreen
          key={view.key}
          mock={mock}
          items={byId}
          part1={view.part1 ?? []}
          draft={save.drafts?.[mock.id]?.[0]}
          onDraft={(json) => saveDraft(mock.id, [json])}
          onDone={(r) => {
            // Part 1 counts like any other answer: right ones earn a level, missed ones go to Fix My Mistakes.
            for (const p of r.part1) answer(p.id, p.outcome, true, false);
            updatePack(pack.id, (p) => ({ ...p, mathsMocks: { ...p.mathsMocks, [mock.id]: { ...r, date: today } }, drafts: dropDraft(p, mock.id) }));
            finish({ kind: 'practice', topics: [], task: mockTaskId(mock.id) }, {
              asked: r.part1.length, firstTimeRight: r.part1.filter((x) => x.outcome === 'right').length, missed: [],
            });
          }}
          onTime={addTime}
          onExit={() => goTab(view.guided ? 'home' : 'practise')}
          onLeft={noteLeft}
          next={view.guided ? next : undefined}
        />
      );
    }
    if (mock) {
      return (
        <MockScreen
          key={view.key}
          mock={mock}
          pack={pack}
          items={byId}
          draft={save.drafts?.[mock.id]}
          onDraft={(answers) => saveDraft(mock.id, answers)}
          onLeft={noteLeft}
          onDone={(partA, partB, seconds) => {
            const result: MockResult = { date: today, seconds, partA, partB };
            finishMock(mock.id, result);
            return result;
          }}
          onTime={addTime}
          onExit={() => goTab(view.guided ? 'home' : 'practise')}
          next={view.guided ? next : undefined}
          dayDone={view.guided && finished}
        />
      );
    }
  }

  if (view.name === 'session') {
    return (
      <SessionScreen
        key={view.key}
        spec={view.spec}
        items={byId}
        pack={pack}
        onAnswer={(id, outcome, credit, firstLook, helped) => answer(id, outcome, credit, true, firstLook, helped)}
        isNew={(id) => (currentSave().progress[conceptOf(byId.get(id)!)]?.seen ?? 0) === 0}
        onFinish={(summary) => finish(view.spec, summary)}
        onExit={() => goTab(view.spec.kind === 'practice' && !view.spec.guided && !view.spec.fromHome ? 'practise' : 'home')}
        onFix={() => startFix(false)}
        onLeft={noteLeft}
        mistakeCount={mistakes.length}
        next={next}
        dayDone={finished}
        examDay={plan.phase === 'exam-day'}
        learned={packRing(pack, progress, save.sessions)}
      />
    );
  }

  if (view.name === 'world' && pack.adventure) {
    const world = pack.adventure.worlds.find((w) => w.id === view.id);
    if (world) {
      return (
        <WorldScreen
          key={view.key}
          world={world}
          parts={pack.adventure.parts}
          guided={view.guided}
          onAnswer={answerGame}
          onFinish={(right, total, stars, points) => finishWorld(world.id, right, total, stars, points)}
          onExit={() => goTab(view.guided ? 'home' : 'games')}
          learned={packRing(pack, progress, save.sessions)}
        />
      );
    }
  }

  if (view.name === 'table') {
    return (
      <TableScreen
        key={view.key}
        group={view.group}
        pack={pack}
        onAnswer={answer}
        onLeft={noteLeft}
        onFinish={(summary) => finish({ kind: 'practice', topics: [], task: tableTaskId(view.group) }, summary)}
        onExit={() => goTab(view.guided ? 'home' : 'practise')}
        next={view.guided ? next : undefined}
        dayDone={view.guided && finished}
      />
    );
  }

  if (view.name === 'parent') {
    return (
      <ParentGate
        key={view.key}
        savedPin={saved.settings.parentPin}
        onSetPin={(parentPin) => commit({ ...savedRef.current!, settings: { ...savedRef.current!.settings, parentPin } })}
        onClose={() => goTab('home')}
      >
        {(changeCode) => (
          <Parent
            pack={pack}
            plan={plan}
            progress={progress}
            sessions={save.sessions}
            daysDone={save.daysDone ?? []}
            studyTime={save.studyTime}
            mockResults={save.mockResults ?? {}}
            mathsMocks={save.mathsMocks ?? {}}
            writing={save.writing ?? {}}
            items={byId}
            today={today}
            tasks={tasks}
            mistakeCount={mistakes.length}
            leftDuring={save.leftDuring ?? {}}
            name={saved.settings.name}
            notifyTopic={isTopic(saved.settings.notifyTopic) ? saved.settings.notifyTopic : undefined}
            onNotifyTopic={(notifyTopic) => {
              const { notifyTopic: _old, ...settings } = savedRef.current!.settings;
              commit({ ...savedRef.current!, settings: notifyTopic ? { ...settings, notifyTopic } : settings });
            }}
            onTestNotify={(t) => publish(t, testNote(now()))}
            saved={saved}
            onRestore={(backup) => {
              // The code just typed on this phone stays, so restoring never locks the parent out.
              const parentPin = savedRef.current?.settings.parentPin ?? backup.settings.parentPin;
              commit({ ...backup, settings: { ...backup.settings, ...(parentPin ? { parentPin } : {}) } });
            }}
            onClose={() => goTab('home')}
            onChangeCode={changeCode}
          />
        )}
      </ParentGate>
    );
  }

  // Any other view (for example a question that no longer exists) falls back to Home.
  const tab: Tab = view.name === 'tab' ? view.tab : 'home';

  return (
    <div className="app">
      <main className="page">
        {tab === 'home' && (
          <Home
            pack={pack}
            plan={journeyOn(plan) ? { ...plan, label: journeyLabel(pack, save.sessions, today), topics: [], catchUp: [] } : plan}
            progress={progress}
            points={save.points}
            today={today}
            when={when}
            ring={packRing(pack, progress, save.sessions)}
            week={week}
            name={saved.settings.name}
            tasks={tasks}
            finished={finished}
            onDayDone={() => updatePack(pack.id, (p) => (
              (p.daysDone ?? []).includes(today) ? p : { ...p, daysDone: [...(p.daysDone ?? []), today] }
            ))}
            badges={plan.phase === 'past' ? [] : badgesFor(pack, save)}
            badgesSeen={save.badgesSeen}
            onBadgesSeen={(ids) => updatePack(pack.id, (p) => ({ ...p, badgesSeen: ids }))}
            muted={soundsOff}
            onMute={(muted) => commit({ ...savedRef.current!, settings: { ...savedRef.current!.settings, muted } })}
            glossaryWords={pack.journey ? 0 : glossary.length}
            glossaryDone={save.sessions.some((x) => x.date === today && x.task === GLOSSARY_TASK)}
            onGlossary={() => startGlossary(true)}
            daysDone={save.daysDone ?? []}
            tomorrow={plan.daysToGo > 1 && pack.journey ? journeyLabel(pack, save.sessions, addDays(today, 1)) : plan.daysToGo > 0 ? planFor(pack, save.sessions, addDays(today, 1)).label : undefined}
            showGuideHint={!saved.settings.guideSeen}
            preview={preview !== null}
            onTask={startTask}
            ahead={pack.journey ? undefined : ahead}
            ringWord={pack.journey ? 'learned' : undefined}
            reach={journeyOn(plan) ? journeyCeiling(pack, save.sessions, today, when, progress) : undefined}
            bonus={journeyOn(plan) ? { left: bonusConcepts(pack, progress, when).length, start: startBonus } : undefined}
            onToolkit={pack.toolkit ? () => go({ name: 'toolkit', from: 'home' }) : undefined}
            catchUp={(() => {
              const topic = pack.catchUp;
              const lesson = pack.lessons?.find((l) => l.topic === topic);
              if (!topic || !lesson || plan.phase === 'exam-day' || plan.phase === 'past' || save.sessions.some((x) => x.task === learnTaskId(topic))) return undefined;
              const task = tasks.find((t) => t.id === learnTaskId(topic));
              return { title: lesson.title, cards: lesson.cards.length, start: () => (task ? startTask(task) : openLearn(topic)) };
            })()}
            onExtra={pack.journey ? undefined : () => startToday(false)}
            onPractise={pack.journey ? undefined : () => goTab('practise')}
            onGuide={() => goTab('guide')}
            onParent={() => go({ name: 'parent', key: nextKey.current++ })}
          />
        )}
        {tab === 'practise' && (
          <Practise
            pack={pack}
            progress={progress}
            mockResults={save.mockResults ?? {}}
            mathsMocks={save.mathsMocks ?? {}}
            writing={save.writing ?? {}}
            items={byId}
            onStart={(title, pool, game) => startPractice(title, pool, game ? gameTaskId(game) : undefined)}
            onTable={(group) => openTable(group)}
            onLesson={(topic) => openLearn(topic)}
            onToolkit={pack.toolkit ? () => go({ name: 'toolkit', from: 'practise' }) : undefined}
            onGlossary={() => startGlossary()}
            onArguments={() => go({ name: 'arguments' })}
            onMock={(id) => openMock(id)}
            onBack={() => goTab('home')}
          />
        )}
        {tab === 'games' && pack.adventure && (
          <GamesTab worlds={pack.adventure.worlds} best={save.worlds ?? {}}
            today={tasks.find((t) => t.kind === 'play')?.world} onPlay={(id) => openWorld(id)} />
        )}
        {tab === 'guide' && <Guide pack={pack} today={today} onParent={() => go({ name: 'parent', key: nextKey.current++ })} />}
        {tab === 'mistakes' && (
          <Mistakes pack={pack} progress={progress} ids={mistakes} items={byId} onStart={() => startFix(false)} />
        )}
      </main>
      <TabBar tab={tab} onChange={goTab} mistakeCount={mistakes.length} only={pack.journey ? ['home', 'guide'] : undefined} />
    </div>
  );
}
