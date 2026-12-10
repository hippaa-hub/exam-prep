// The question types added for the lab-report pack: sort into boxes, build a sentence, which graph, decimal means.
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi, type Mock } from 'vitest';
import type { BuildItem, GraphItem, NumericItem, RateItem, SortItem } from '../content/types';
import { ItemView } from './ItemView';

afterEach(cleanup);
/** The outcome and message of the last answer (the third argument, "I don't know", is left out). */
const last = (f: Mock) => f.mock.calls[f.mock.calls.length - 1].slice(0, 2);

const sortItem: SortItem = {
  id: 's', type: 'sort', prompt: 'Sort them', boxes: ['IDPV', 'DPV', 'CV'],
  cards: [{ text: 'Length', box: 0 }, { text: 'Time', box: 1 }, { text: 'Mass', box: 2 }],
};

describe('sort into boxes', () => {
  it('is right when every card is in its box, and names the cards in the wrong box', () => {
    const onResult = vi.fn();
    render(<ItemView item={sortItem} locked={false} onResult={onResult} />);
    const place = (card: string, box: string) => { fireEvent.click(screen.getByRole('button', { name: card })); fireEvent.click(screen.getByRole('button', { name: box })); };
    place('Length', 'IDPV'); place('Time', 'CV'); place('Mass', 'DPV');
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(last(onResult)).toEqual(['wrong', 'Check: Time, Mass.']);
    cleanup();
    render(<ItemView item={sortItem} locked={false} onResult={onResult} />);
    place('Length', 'IDPV'); place('Time', 'DPV'); place('Mass', 'CV');
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(last(onResult)).toEqual(['right', undefined]);
  });
});

describe('build a sentence', () => {
  const item: BuildItem = {
    id: 'b', type: 'build', prompt: 'Build it',
    parts: [{ label: 'If', options: ['hotter,', 'bigger,'], answer: 0 }, { label: 'then', options: ['faster', 'slower'], answer: 0 }],
  };
  it('checks each part', () => {
    const onResult = vi.fn();
    render(<ItemView item={item} locked={false} onResult={onResult} />);
    fireEvent.click(screen.getByRole('button', { name: 'hotter,' }));
    fireEvent.click(screen.getByRole('button', { name: 'slower' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(last(onResult)).toEqual(['wrong', 'Check the "then" part.']);
  });
});

describe('which graph', () => {
  const spec = { x: 'Temperature (°C)', y: 'Mean time (s)', kind: 'scatter' as const, xs: ['10', '20'], ys: [176, 121] };
  const item: GraphItem = {
    id: 'g', type: 'graph', prompt: 'Which graph?', answer: 0,
    graphs: [{ spec: { ...spec, title: 'Effect of temperature' }, why: 'Correct.' }, { spec, why: 'No title.' }],
  };
  it('draws every graph and says why a wrong one is wrong', () => {
    const onResult = vi.fn();
    render(<ItemView item={item} locked={false} onResult={onResult} />);
    expect(screen.getAllByRole('img')).toHaveLength(2);
    fireEvent.click(screen.getByRole('img', { name: /A graph with no title/ }).closest('button')!);
    expect(last(onResult)).toEqual(['wrong', 'No title.']);
  });
});

describe('a mean with decimals', () => {
  const item: NumericItem = { id: 'n', type: 'numeric', decimals: true, prompt: 'Mean of 12, 15, 14', fields: [{ label: 'Mean (cm)', answer: 13.7 }] };
  it('has a decimal point key and accepts 13.7', () => {
    const onResult = vi.fn();
    render(<ItemView item={item} locked={false} onResult={onResult} />);
    for (const k of ['1', '3', 'decimal point', '7']) fireEvent.click(screen.getByRole('button', { name: k }));
    fireEvent.click(screen.getByRole('button', { name: 'Check my answer' }));
    expect(last(onResult)).toEqual(['right', undefined]);
  });
  it('has no decimal point for whole-number questions', () => {
    render(<ItemView item={{ ...item, decimals: undefined }} locked={false} onResult={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'decimal point' })).toBeNull();
  });
});

describe('rate the answer', () => {
  const item: RateItem = {
    id: 'r', type: 'rate', prompt: 'Which band?', answerText: 'My hypothesis was supported.',
    bands: ['1–2', '3–4', '5–6', '7–8'], band: 1, why: 'Clear, but no reason.',
  };
  it('says the right band and why, and lets her skip the "why" box', () => {
    const onResult = vi.fn();
    render(<ItemView item={item} locked={false} onResult={onResult} />);
    expect(screen.getByRole('button', { name: 'Check' })).toHaveProperty('disabled', true);
    fireEvent.click(screen.getByRole('button', { name: '7–8' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(last(onResult)).toEqual(['wrong', 'You chose 7–8. It is 3–4: Clear, but no reason.']);
    cleanup();
    render(<ItemView item={item} locked={false} onResult={onResult} />);
    fireEvent.click(screen.getByRole('button', { name: '3–4' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(last(onResult)).toEqual(['right', 'Clear, but no reason.']);
  });
});
