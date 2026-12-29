export interface VariantResultInput {
  key: string;
  visitors: number;
  conversions: number;
  isControl?: boolean;
}

export interface VariantResult {
  key: string;
  visitors: number;
  conversions: number;
  rate: number;
  credibleInterval: [number, number];
  isControl: boolean;
}

export interface ExperimentResult {
  variants: VariantResult[];
  probabilityChallengerBeatsControl: number | null;
  lift: number | null;
  ready: boolean;
  reason: string;
}

function logGamma(x: number): number {
  const coefficients = [
    76.18009172947146, -86.50532032941677, 24.01409824083091,
    -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5,
  ];
  let y = x;
  let tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j += 1) {
    y += 1;
    ser += coefficients[j] / y;
  }
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

function betaContinuedFraction(a: number, b: number, x: number): number {
  const maxIterations = 200;
  const epsilon = 3e-12;
  const tiny = 1e-300;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= maxIterations; m += 1) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    h *= d * c;
    aa = -((a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const delta = d * c;
    h *= delta;
    if (Math.abs(delta - 1) < epsilon) break;
  }
  return h;
}

export function regularizedBeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(
    logGamma(a + b) -
      logGamma(a) -
      logGamma(b) +
      a * Math.log(x) +
      b * Math.log(1 - x),
  );
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betaContinuedFraction(a, b, x)) / a;
  }
  return 1 - (bt * betaContinuedFraction(b, a, 1 - x)) / b;
}

export function betaCdf(x: number, alpha: number, beta: number): number {
  return regularizedBeta(x, alpha, beta);
}

export function betaQuantile(
  probability: number,
  alpha: number,
  beta: number,
): number {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2;
    if (betaCdf(mid, alpha, beta) < probability) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

export function probabilityBBeatsA(
  aConversions: number,
  aVisitors: number,
  bConversions: number,
  bVisitors: number,
): number {
  const aAlpha = 1 + aConversions;
  const aBeta = 1 + Math.max(0, aVisitors - aConversions);
  const bAlpha = 1 + bConversions;
  const bBeta = 1 + Math.max(0, bVisitors - bConversions);
  const steps = 2000;
  const width = 1 / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i += 1) {
    const p = i * width;
    const aDensity =
      Math.exp(
        logGamma(aAlpha + aBeta) -
          logGamma(aAlpha) -
          logGamma(aBeta) +
          (aAlpha - 1) * Math.log(Math.max(p, 1e-12)) +
          (aBeta - 1) * Math.log(Math.max(1 - p, 1e-12)),
      );
    const weight = i === 0 || i === steps ? 0.5 : i % 2 === 1 ? 4 : 2;
    sum += weight * aDensity * (1 - betaCdf(p, bAlpha, bBeta));
  }
  return Math.min(1, Math.max(0, (sum * width) / 3));
}

export function experimentResult(input: {
  variants: VariantResultInput[];
  minVisitors: number;
  daysRunning: number;
  minDays: number;
}): ExperimentResult {
  const variants = input.variants.map((variant) => {
    const visitors = Math.max(0, variant.visitors);
    const conversions = Math.min(Math.max(0, variant.conversions), visitors);
    const alpha = 1 + conversions;
    const beta = 1 + Math.max(0, visitors - conversions);
    return {
      key: variant.key,
      visitors,
      conversions,
      rate: visitors > 0 ? conversions / visitors : 0,
      credibleInterval: [
        betaQuantile(0.025, alpha, beta),
        betaQuantile(0.975, alpha, beta),
      ] as [number, number],
      isControl: Boolean(variant.isControl),
    };
  });
  const control = variants.find((variant) => variant.isControl) ?? variants[0];
  const challenger = variants.find((variant) => variant !== control);
  if (!control || !challenger) {
    return {
      variants,
      probabilityChallengerBeatsControl: null,
      lift: null,
      ready: false,
      reason: "At least two variants are required.",
    };
  }
  const probability = probabilityBBeatsA(
    control.conversions,
    control.visitors,
    challenger.conversions,
    challenger.visitors,
  );
  const lift =
    control.rate > 0 ? (challenger.rate - control.rate) / control.rate : null;
  const enoughVisitors = variants.every(
    (variant) => variant.visitors >= input.minVisitors,
  );
  const enoughDays = input.daysRunning >= input.minDays;
  const ready = enoughVisitors && enoughDays;
  let reason = "Enough data to make a decision.";
  if (!enoughVisitors && !enoughDays) {
    reason = `Needs ${input.minVisitors} visitors per variant and ${input.minDays} days.`;
  } else if (!enoughVisitors) {
    reason = `Needs ${input.minVisitors} visitors per variant.`;
  } else if (!enoughDays) {
    reason = `Needs ${input.minDays} days of running time.`;
  }
  return {
    variants,
    probabilityChallengerBeatsControl: probability,
    lift,
    ready,
    reason,
  };
}
