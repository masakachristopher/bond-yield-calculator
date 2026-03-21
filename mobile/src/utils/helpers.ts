import { CURRENCY_DECIMALS } from "../constants/currency";

export function formatWithCommas(value: string): string {
  const [integer, decimal] = value.split('.');
  const withCommas = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return decimal !== undefined ? `${withCommas}.${decimal}` : withCommas;
}

export function stripCommas(value: string): string {
  return value.replace(/,/g, '');
}

export function formatNumber(value: number): string {
  return value.toFixed(CURRENCY_DECIMALS).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}