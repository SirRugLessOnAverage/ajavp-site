export interface EvolutionChartScale {
  width: number;
  height: number;
  padding: { top: number; right: number; bottom: number; left: number };
  innerWidth: number;
  innerHeight: number;
  minPts: number;
  maxPts: number;
  gridTicks: number[];
  getY: (pts: number) => number;
  getX: (index: number, total: number) => number;
}

/**
 * Computes responsive SVG dimensions, dynamic Y bounds, and clean grid ticks
 * based on the visible point series and stage count.
 */
export function computeEvolutionChartScale(
  values: number[],
  stageCount: number
): EvolutionChartScale {
  const width = Math.max(680, stageCount * 136);
  const height = 280;
  const padding = { top: 54, right: 56, bottom: 48, left: 54 };

  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  const rawMin = values.length > 0 ? Math.min(0, ...values) : 0;
  const rawMax = values.length > 0 ? Math.max(50, ...values) : 150;
  const rawSpan = Math.max(50, rawMax - rawMin);

  const step = rawSpan > 350 ? 100 : 50;
  const minTick = rawMin < 0 ? Math.floor(rawMin / step) * step : 0;
  const maxTick = Math.ceil(rawMax / step) * step;

  const gridTicks: number[] = [];
  for (let tick = minTick; tick <= maxTick; tick += step) {
    gridTicks.push(tick);
  }

  // Headroom above maxTick ensures rank pills above the top point never clip.
  const minPts = minTick < 0 ? minTick - Math.round(step * 0.25) : 0;
  const maxPts = maxTick + Math.round(step * 0.25);
  const ptsRange = Math.max(1, maxPts - minPts);

  const getY = (pts: number) => {
    const normalized = (pts - minPts) / ptsRange;
    return padding.top + innerHeight - normalized * innerHeight;
  };

  const getX = (index: number, total: number) => {
    if (total <= 1) return padding.left + innerWidth / 2;
    return padding.left + (index / (total - 1)) * innerWidth;
  };

  return {
    width,
    height,
    padding,
    innerWidth,
    innerHeight,
    minPts,
    maxPts,
    gridTicks,
    getY,
    getX,
  };
}
