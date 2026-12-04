import { describe, expect, test } from 'vitest';
import { render } from 'vitest-browser-preact';

import type { ClockLineProps } from '#src/ClockLine';

import { ClockLine } from '#src/ClockLine';

describe('<ClockLine />', () => {
  test('rest props do not override computed y1/y2', async () => {
    const props = {
      graduation: true,
      length: 80,
      limit: 10,
      y1: 999,
      y2: -999,
    } as unknown as ClockLineProps;
    const { container } = await render(<ClockLine {...props} />);
    const line = container.querySelector('line');
    expect(line).not.toBeNull();
    // Computed y1 = length - limit = 70, not the rest value 999
    expect(line?.getAttribute('y1')).toBe('70');
    // Computed y2 = -limit = -10, not the rest value -999
    expect(line?.getAttribute('y2')).toBe('-10');
  });

  test('graduation line uses length - limit for y1 and -limit for y2', async () => {
    const { container } = await render(
      <ClockLine graduation length={6} limit={10} />,
    );
    const line = container.querySelector('line');
    expect(line).not.toBeNull();
    expect(line?.getAttribute('y1')).toBe('-4'); // 6 - 10
    expect(line?.getAttribute('y2')).toBe('-10'); // -limit
  });

  test('regular line omits y1 and sets y2 to -length', async () => {
    const { container } = await render(<ClockLine length={80} />);
    const line = container.querySelector('line');
    expect(line).not.toBeNull();
    expect(line?.getAttribute('y1')).toBeNull();
    expect(line?.getAttribute('y2')).toBe('-80');
  });

  test('rest props do not override the computed stroke-linecap', async () => {
    const props = {
      'length': 80,
      'stroke-linecap': 'butt',
    } as unknown as ClockLineProps;
    const { container } = await render(<ClockLine {...props} />);
    const line = container.querySelector('line');
    expect(line?.getAttribute('stroke-linecap')).toBe('round');
  });
});
