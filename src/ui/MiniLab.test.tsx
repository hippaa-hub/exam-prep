// The mini-lab screen: 12 trials fill the raw table, then her means are checked and the graph appears.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { MiniLab } from './MiniLab';

afterEach(() => { cleanup(); vi.useRealTimers(); });

it('runs 12 trials, checks each mean, then draws the graph and offers a model pattern', () => {
  vi.useFakeTimers();
  render(<MiniLab title="Mini-lab" intro="Try it" />);
  for (let n = 0; n < 12; n++) {
    fireEvent.click(screen.getByRole('button', { name: /^Run trial/ }));
    act(() => { vi.advanceTimersByTime(5000); });
  }
  expect(screen.getByText(/All 12 trials done/)).toBeTruthy();
  const rows = screen.getAllByRole('row').slice(2);
  expect(rows).toHaveLength(4);
  rows.forEach((row, i) => {
    const trials = [...row.querySelectorAll('td')].slice(0, 3).map((td) => Number(td.textContent));
    const box = screen.getByLabelText(`Mean at ${[10, 20, 30, 40][i]} °C`);
    fireEvent.change(box, { target: { value: '999' } });
    fireEvent.click(row.querySelector('button')!);
    expect(screen.getByText(/not quite/)).toBeTruthy();
    fireEvent.change(box, { target: { value: ((trials[0] + trials[1] + trials[2]) / 3).toFixed(1) } });
    fireEvent.click(row.querySelector('button')!);
  });
  expect(screen.queryByText(/not quite/)).toBeNull();
  expect(screen.getByRole('img', { name: /water temperature/i })).toBeTruthy();
  fireEvent.change(screen.getByLabelText(/Write the pattern/), { target: { value: 'As temperature increased, more crossed.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
  expect(screen.getByText(/kinetic energy/)).toBeTruthy();
});
