import { CouponFrequency } from "../types/api/bond";

interface FrequencyOption {
  value: CouponFrequency;
  label: string;
}

const STANDARD_FREQUENCIES: FrequencyOption[] = [
  { value: 'annual', label: 'Annual' },
  { value: 'semi-annual', label: 'Semi-Annual' },
];

const EXTENDED_FREQUENCIES: FrequencyOption[] = [
  ...STANDARD_FREQUENCIES,
  { value: 'quarterly', label: 'Quarterly' },
];

export const ENABLE_EXTENDED_FREQUENCIES = false;

export const FREQUENCY_OPTIONS: FrequencyOption[] = ENABLE_EXTENDED_FREQUENCIES
  ? EXTENDED_FREQUENCIES
  : STANDARD_FREQUENCIES;

export const DEFAULT_BOND_VALUES = {
  faceValue: '1000',
  couponRate: '5',
  marketPrice: '985',
  yearsToMaturity: '10',
  couponFrequency: 'semi-annual' as CouponFrequency
};
