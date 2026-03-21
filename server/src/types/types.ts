export interface BondRequest {
    faceValue: number;
    annualCouponRate: number; // percentage, 5 for 5%
    marketPrice: number;
    yearsToMaturity: number;
    couponFrequency: 'annual' | 'semi-annual' | 'quarterly';
}

export interface CashFlowEntry {
    period: number;
    paymentDate: string;
    couponPayment: number;
    cumulativeInterest: number;
    remainingPrincipal: number;
}

export interface BondResult {
    currentYield: number;
    yieldToMaturity: number;
    totalInterestEarned: number;
    premiumOrDiscount: 'premium' | 'discount' | 'par';
    premiumDiscountAmount: number;
    cashFlowSchedule: CashFlowEntry[];
}
