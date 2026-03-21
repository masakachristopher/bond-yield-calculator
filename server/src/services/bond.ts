import { BondRequest, BondResult, CashFlowEntry } from "../types/types";

export function calculateBond(input: BondRequest): BondResult {
  const { faceValue, annualCouponRate, marketPrice, yearsToMaturity, couponFrequency } = input;

  const periodsPerYear = couponFrequency === 'quarterly' ? 4 : couponFrequency === 'semi-annual' ? 2 : 1;
  const totalPeriods = yearsToMaturity * periodsPerYear;
  const couponPayment = (faceValue * (annualCouponRate / 100)) / periodsPerYear;

  // Current Yield
  const annualCoupon = faceValue * (annualCouponRate / 100);
  const currentYield = (annualCoupon / marketPrice) * 100;

  // Yield to Maturity (Newton-Raphson method)
  const yieldToMaturity = calculateYTM(marketPrice, couponPayment, faceValue, totalPeriods, periodsPerYear);

  // Total interest earned
  const totalInterestEarned = couponPayment * totalPeriods;

  // Premium or Discount
  const premiumDiscountAmount = round(marketPrice - faceValue, 2);
  const premiumOrDiscount: BondResult['premiumOrDiscount'] =
    premiumDiscountAmount > 0 ? 'premium' : premiumDiscountAmount < 0 ? 'discount' : 'par';

  // Cash flow schedule
  const cashFlowSchedule = generateCashFlowSchedule(
    faceValue,
    couponPayment,
    totalPeriods,
    periodsPerYear
  );

  return {
    currentYield: round(currentYield, 4),
    yieldToMaturity: round(yieldToMaturity, 4),
    totalInterestEarned: round(totalInterestEarned, 2),
    premiumOrDiscount,
    premiumDiscountAmount: Math.abs(premiumDiscountAmount),
    cashFlowSchedule
  };
}

function calculateYTM(
  marketPrice: number,
  couponPayment: number,
  faceValue: number,
  totalPeriods: number,
  periodsPerYear: number
): number {

  const MIN_RATE = -0.5;
  const MAX_RATE = 1.0;  
  let converged = false;

  // Initial guess using approximate formula
  let rate = ((couponPayment + (faceValue - marketPrice) / totalPeriods) / ((faceValue + marketPrice) / 2));
  // Keep rate within safe limits
  rate = Math.max(MIN_RATE, Math.min(MAX_RATE, rate));

  const maxIterations = 200;
  
  // Scale tolerance with market price to handle large bonds and avoid floating-point precision errors
  const tolerance = Math.max(1e-15, marketPrice * 1e-15);

  for (let i = 0; i < maxIterations; i++) {
    const { price, derivative } = bondPriceAndDerivative(rate, couponPayment, faceValue, totalPeriods);
    const diff = price - marketPrice;

    if (Math.abs(diff) < tolerance) {
      converged = true;
      break;
    }
    if (Math.abs(derivative) < 1e-15) break;

    rate = rate - diff / derivative;
    // Prevent rate from going too negative - keep rate within safe limits
    rate = Math.max(MIN_RATE, Math.min(MAX_RATE, rate));
  }

  // No stable solution within the allowed limit
  if (!converged) {
    throw new Error("Yield to Maturity did not converge");
  }

  // Convert per-period rate to annual percentage
  return rate * periodsPerYear * 100;
}

function bondPriceAndDerivative(
  rate: number,
  couponPayment: number,
  faceValue: number,
  totalPeriods: number,
): { price: number; derivative: number } {
  let price = 0;
  let derivative = 0;

  for (let t = 1; t <= totalPeriods; t++) {
    const df = Math.pow(1 + rate, -t);
    price += couponPayment * df;
    derivative += -t * couponPayment * Math.pow(1 + rate, -(t + 1));
  }

  // Add face value at maturity
  const dfn = Math.pow(1 + rate, -totalPeriods);
  price += faceValue * dfn;
  derivative += -totalPeriods * faceValue * Math.pow(1 + rate, -(totalPeriods + 1));

  return { price, derivative };
}

function generateCashFlowSchedule(
  faceValue: number,
  couponPayment: number,
  totalPeriods: number,
  periodsPerYear: number
): CashFlowEntry[] {
  const schedule: CashFlowEntry[] = [];
  const today = new Date();
  let cumulativeInterest = 0;
  const monthsPerPeriod = 12 / periodsPerYear;

  for (let period = 1; period <= totalPeriods; period++) {
    cumulativeInterest += couponPayment;

    const paymentDate = new Date(today);
    paymentDate.setMonth(paymentDate.getMonth() + monthsPerPeriod * period);

    schedule.push({
      period,
      paymentDate: paymentDate.toISOString().split('T')[0],
      couponPayment: round(couponPayment, 2),
      cumulativeInterest: round(cumulativeInterest, 2),
      remainingPrincipal: round(faceValue, 2),
    });
  }

  return schedule;
}

function round(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
