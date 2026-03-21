import { API_BASE_URL } from '../constants/api';
import { BondRequest, BondResult } from '../types/api/bond';

export async function calculateBond(input: BondRequest): Promise<BondResult> {
  const response = await fetch(`${API_BASE_URL}/api/bonds/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Calculation failed');
  }

  return response.json();
}
