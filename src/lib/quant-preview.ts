export const samplePrices = Array.from({ length: 180 }, (_, day) =>
  100 + day * .07 + 6 * Math.sin(day / 12) + 4 * Math.sin(day / 31) + 1.2 * Math.sin(day * 1.4)
);

type Settings = { fast: number; slow: number; cost: number; model: 'trend' | 'pullback' };

export function drawdown(values: number[]) {
  let peak = values[0];
  return Math.max(...values.map(value => {
    peak = Math.max(peak, value);
    return 1 - value / peak;
  }));
}

export function replay({ fast, slow, cost, model }: Settings) {
  const equity = [100];
  const benchmark = [100];
  const returns: number[] = [];
  let holding = false;
  let entries = 0;
  const average = (end: number, length: number) =>
    samplePrices.slice(end - length + 1, end + 1).reduce((sum, price) => sum + price, 0) / length;

  for (let day = slow; day < samplePrices.length; day++) {
    const signalDay = day - 1;
    const fastAverage = average(signalDay, fast);
    const slowAverage = average(signalDay, slow);
    const nextHolding = model === 'trend'
      ? fastAverage > slowAverage
      : fastAverage > slowAverage && samplePrices[signalDay] < fastAverage;
    if (nextHolding && !holding) entries++;
    const dailyMove = samplePrices[day] / samplePrices[signalDay] - 1;
    const netMove = (nextHolding ? dailyMove : 0) - (nextHolding === holding ? 0 : cost / 10_000);
    returns.push(netMove);
    equity.push(equity.at(-1)! * (1 + netMove));
    benchmark.push(benchmark.at(-1)! * (1 + dailyMove));
    holding = nextHolding;
  }
  return { equity, benchmark, returns, entries };
}

export function resample(returns: number[], volatility: number, seed: number) {
  let state = seed;
  function index() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return Math.floor(state / 4294967296 * returns.length);
  }
  return Array.from({ length: 200 }, () => {
    const path = [100];
    for (const _ of returns) path.push(path.at(-1)! * (1 + returns[index()] * volatility));
    return { path, ending: path.at(-1)!, drawdown: drawdown(path) };
  }).sort((a, b) => a.ending - b.ending);
}
