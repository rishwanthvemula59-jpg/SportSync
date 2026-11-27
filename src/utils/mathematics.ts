import type { GroundState, MathStep } from '../types/tournament';

export interface GcdResult {
  value: number;
  steps: MathStep[];
}

export interface LcmResult {
  value: number;
  steps: MathStep[];
}

export interface ExtendedGcdStep {
  a: number;
  b: number;
  quotient: number;
  remainder: number;
  equation: string;
}

export interface ExtendedGcdResult {
  gcd: number;
  x: number;
  y: number;
  steps: ExtendedGcdStep[];
}

export interface ModularInverseResult {
  exists: boolean;
  inverse: number | null;
  extended: ExtendedGcdResult;
}

export interface TeamCalculationResult {
  teamCount: number;
  battersPerTeam: number;
  bowlersPerTeam: number;
  totalPerTeam: number;
  moduloSteps: MathStep[];
  subtractionSteps: MathStep[];
}

export interface PracticeDayResult {
  commonDay: number;
  steps: MathStep[];
  pairwiseNote: string;
}

export interface BowlerCalculationResult {
  bowlerNumber: number;
  remainder: number;
  steps: MathStep[];
}

export interface GroundAllocationResult {
  preferredGround: number;
  allocatedGround: number | null;
  checkedOrder: number[];
  allOccupied: boolean;
  steps: MathStep[];
}

export interface TeamCodeResult {
  input: number;
  key: number;
  modulus: number;
  output: number;
  product: number;
  steps: MathStep[];
}

export function validatePositiveInteger(
  value: number,
  label: string,
  min = 1,
  max = 1000
): string | null {
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    return `${label} must be a whole number.`;
  }
  if (value < min) {
    return `${label} must be at least ${min}.`;
  }
  if (value > max) {
    return `${label} must be ${max} or less.`;
  }
  return null;
}

export function normalizeModulo(value: number, modulus: number): number {
  if (!Number.isInteger(modulus) || modulus <= 0) {
    throw new Error('Modulus must be a positive integer.');
  }
  return ((value % modulus) + modulus) % modulus;
}

export function gcd(aInput: number, bInput: number): GcdResult {
  let a = Math.abs(Math.trunc(aInput));
  let b = Math.abs(Math.trunc(bInput));

  if (a === 0 && b === 0) {
    throw new Error('GCD(0, 0) is undefined.');
  }

  const steps: MathStep[] = [];

  if (b === 0) {
    steps.push({ expression: `GCD(${a}, 0) = ${a}` });
    return { value: a, steps };
  }

  while (b !== 0) {
    const remainder = a % b;
    steps.push({
      expression: `${a} mod ${b} = ${remainder}`,
      explanation:
        remainder === 0
          ? `Remainder is 0, so GCD = ${b}`
          : `Replace (${a}, ${b}) with (${b}, ${remainder})`,
    });
    a = b;
    b = remainder;
  }

  return { value: a, steps };
}

export function gcdSubtraction(aInput: number, bInput: number): GcdResult {
  let a = Math.abs(Math.trunc(aInput));
  let b = Math.abs(Math.trunc(bInput));

  if (a <= 0 || b <= 0) {
    throw new Error('Both numbers must be positive integers for subtraction method.');
  }

  const steps: MathStep[] = [];
  let guard = 0;

  while (a !== b && guard < 200) {
    if (a > b) {
      const next = a - b;
      steps.push({ expression: `${a} - ${b} = ${next}` });
      a = next;
    } else {
      const next = b - a;
      steps.push({ expression: `${b} - ${a} = ${next}` });
      b = next;
    }
    guard += 1;
  }

  steps.push({ expression: `Both values equal ${a}, so GCD = ${a}` });
  return { value: a, steps };
}

export function lcm(aInput: number, bInput: number): LcmResult {
  const a = Math.trunc(aInput);
  const b = Math.trunc(bInput);

  if (a <= 0 || b <= 0) {
    throw new Error('Both numbers must be positive integers.');
  }

  const gcdRes = gcd(a, b);
  const value = (a / gcdRes.value) * b;

  const steps: MathStep[] = [
    { expression: `GCD(${a}, ${b}) = ${gcdRes.value}` },
    { expression: `LCM(${a}, ${b}) = (${a} × ${b}) / ${gcdRes.value} = ${value}` },
  ];

  return { value, steps };
}

export function lcmMultiple(numbers: number[]): LcmResult {
  if (numbers.length === 0) {
    throw new Error('At least one positive integer is required.');
  }
  for (const n of numbers) {
    if (!Number.isInteger(n) || n <= 0) {
      throw new Error('All intervals must be positive integers.');
    }
  }

  if (numbers.length === 1) {
    return {
      value: numbers[0],
      steps: [{ expression: `LCM(${numbers[0]}) = ${numbers[0]}` }],
    };
  }

  const steps: MathStep[] = [];
  let current = numbers[0];

  for (let i = 1; i < numbers.length; i += 1) {
    const next = numbers[i];
    const pair = lcm(current, next);
    steps.push(...pair.steps);
    current = pair.value;
  }

  return { value: current, steps };
}

export function calculateTeams(batters: number, bowlers: number): TeamCalculationResult {
  const errA = validatePositiveInteger(batters, 'Number of batters', 1, 500);
  if (errA) throw new Error(errA);
  const errB = validatePositiveInteger(bowlers, 'Number of bowlers', 1, 500);
  if (errB) throw new Error(errB);

  const gcdMod = gcd(batters, bowlers);
  const gcdSub = gcdSubtraction(batters, bowlers);

  const teamCount = gcdMod.value;
  const battersPerTeam = batters / teamCount;
  const bowlersPerTeam = bowlers / teamCount;

  return {
    teamCount,
    battersPerTeam,
    bowlersPerTeam,
    totalPerTeam: battersPerTeam + bowlersPerTeam,
    moduloSteps: gcdMod.steps,
    subtractionSteps: gcdSub.steps,
  };
}

export function calculateCommonPracticeDay(intervals: number[]): PracticeDayResult {
  const res = lcmMultiple(intervals);
  const a = intervals[0];
  const b = intervals[1] ?? intervals[0];
  const abGcd = gcd(a, b).value;
  const abLcm = lcm(a, b).value;

  return {
    commonDay: res.value,
    steps: res.steps,
    pairwiseNote: `For two intervals (${a} and ${b}): GCD(${a}, ${b}) × LCM(${a}, ${b}) = ${abGcd} × ${abLcm} = ${a * b} = ${a} × ${b}.`,
  };
}

export function calculateBowler(
  overNumber: number,
  totalBowlers: number
): BowlerCalculationResult {
  const errOver = validatePositiveInteger(overNumber, 'Current over', 1, 500);
  if (errOver) throw new Error(errOver);
  const errBowlers = validatePositiveInteger(totalBowlers, 'Number of bowlers', 1, 20);
  if (errBowlers) throw new Error(errBowlers);

  const zeroIndexed = overNumber - 1;
  const remainder = normalizeModulo(zeroIndexed, totalBowlers);
  const bowlerNumber = remainder + 1;

  const steps: MathStep[] = [
    { expression: `((${overNumber} - 1) mod ${totalBowlers}) + 1` },
    { expression: `(${zeroIndexed} mod ${totalBowlers}) + 1` },
    { expression: `${remainder} + 1 = ${bowlerNumber}` },
  ];

  return {
    bowlerNumber,
    remainder,
    steps,
  };
}

export function calculatePreferredGround(
  matchNumber: number,
  totalGrounds: number
): number {
  const errMatch = validatePositiveInteger(matchNumber, 'Match number', 1, 500);
  if (errMatch) throw new Error(errMatch);
  const errGrounds = validatePositiveInteger(totalGrounds, 'Total grounds', 1, 20);
  if (errGrounds) throw new Error(errGrounds);

  return normalizeModulo(matchNumber - 1, totalGrounds) + 1;
}

export function findAvailableGround(
  matchNumber: number,
  grounds: GroundState[]
): GroundAllocationResult {
  const totalGrounds = grounds.length;
  const preferredGround = calculatePreferredGround(matchNumber, totalGrounds);
  const zeroIndexed = matchNumber - 1;
  const remainder = normalizeModulo(zeroIndexed, totalGrounds);

  const steps: MathStep[] = [
    { expression: `Preferred = ((${matchNumber} - 1) mod ${totalGrounds}) + 1` },
    { expression: `(${zeroIndexed} mod ${totalGrounds}) + 1 = ${remainder} + 1 = Ground ${preferredGround}` },
  ];

  const checkedOrder: number[] = [];
  let allocatedGround: number | null = null;

  for (let offset = 0; offset < totalGrounds; offset += 1) {
    const candidateId = ((preferredGround - 1 + offset) % totalGrounds) + 1;
    checkedOrder.push(candidateId);
    const ground = grounds.find((g) => g.id === candidateId);
    if (ground && ground.status === 'available') {
      allocatedGround = candidateId;
      if (offset === 0) {
        steps.push({ expression: `Ground ${candidateId} is available — allocated Ground ${candidateId}` });
      } else {
        steps.push({
          expression: `Preferred Ground ${preferredGround} unavailable; next available is Ground ${candidateId}`,
        });
      }
      break;
    }
  }

  if (allocatedGround === null) {
    steps.push({ expression: 'All grounds are currently occupied or reserved — match waiting' });
  }

  return {
    preferredGround,
    allocatedGround,
    checkedOrder,
    allOccupied: allocatedGround === null,
    steps,
  };
}

export function extendedGCD(aInput: number, bInput: number): ExtendedGcdResult {
  const a = Math.trunc(aInput);
  const b = Math.trunc(bInput);
  const steps: ExtendedGcdStep[] = [];

  function recurse(currA: number, currB: number): { gcd: number; x: number; y: number } {
    if (currB === 0) {
      return { gcd: currA, x: 1, y: 0 };
    }
    const quotient = Math.floor(currA / currB);
    const remainder = currA % currB;
    steps.push({
      a: currA,
      b: currB,
      quotient,
      remainder,
      equation: `${currA} = ${quotient} × ${currB} + ${remainder}`,
    });
    const next = recurse(currB, remainder);
    return {
      gcd: next.gcd,
      x: next.y,
      y: next.x - quotient * next.y,
    };
  }

  const result = recurse(a, b);
  return { ...result, steps };
}

export function modularInverse(aInput: number, modulusInput: number): ModularInverseResult {
  if (!Number.isInteger(modulusInput) || modulusInput <= 1) {
    throw new Error('Modulus must be an integer greater than 1.');
  }
  const a = normalizeModulo(Math.trunc(aInput), modulusInput);
  const extended = extendedGCD(modulusInput, a);

  if (extended.gcd !== 1) {
    return { exists: false, inverse: null, extended };
  }

  // Since extendedGCD(modulus, a) gives modulus*x + a*y = 1, y is the inverse of a mod modulus
  const inverse = normalizeModulo(extended.y, modulusInput);
  return { exists: true, inverse, extended };
}

export function modularPower(baseInput: number, expInput: number, modulusInput: number): number {
  if (!Number.isInteger(modulusInput) || modulusInput <= 0) {
    throw new Error('Modulus must be a positive integer.');
  }
  if (!Number.isInteger(expInput) || expInput < 0) {
    throw new Error('Exponent must be a non-negative integer.');
  }

  let result = 1 % modulusInput;
  let base = normalizeModulo(baseInput, modulusInput);
  let exp = expInput;

  while (exp > 0) {
    if (exp % 2 === 1) {
      result = (result * base) % modulusInput;
    }
    exp = Math.floor(exp / 2);
    base = (base * base) % modulusInput;
  }

  return result;
}

export function encodeTeamNumber(
  teamNumber: number,
  encodingKey = 3,
  modulus = 7
): TeamCodeResult {
  const errTeam = validatePositiveInteger(teamNumber, 'Team number', 1, modulus - 1);
  if (errTeam) throw new Error(errTeam);

  const product = teamNumber * encodingKey;
  const output = normalizeModulo(product, modulus);

  return {
    input: teamNumber,
    key: encodingKey,
    modulus,
    output,
    product,
    steps: [
      { expression: `(${teamNumber} × ${encodingKey}) mod ${modulus}` },
      { expression: `${product} mod ${modulus} = ${output}` },
    ],
  };
}

export function decodeTeamNumber(
  encodedNumber: number,
  decodingKey = 5,
  modulus = 7
): TeamCodeResult {
  const errEncoded = validatePositiveInteger(encodedNumber, 'Encoded number', 1, modulus - 1);
  if (errEncoded) throw new Error(errEncoded);

  const product = encodedNumber * decodingKey;
  const output = normalizeModulo(product, modulus);

  return {
    input: encodedNumber,
    key: decodingKey,
    modulus,
    output,
    product,
    steps: [
      { expression: `(${encodedNumber} × ${decodingKey}) mod ${modulus}` },
      { expression: `${product} mod ${modulus} = ${output}` },
    ],
  };
}
