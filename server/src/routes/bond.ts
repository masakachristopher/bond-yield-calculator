import type { FastifyInstance } from 'fastify';
import { calculateBond } from '../services/bond';
import { BondRequest } from '../types/types';

const calculateSchema = {
  body: {
    type: 'object',
    required: ['faceValue', 'annualCouponRate', 'marketPrice', 'yearsToMaturity', 'couponFrequency'],
    properties: {
      faceValue: { type: 'number', minimum: 0.01 },
      annualCouponRate: { type: 'number', minimum: 0, maximum: 100 },
      marketPrice: { type: 'number', minimum: 0.01 },
      yearsToMaturity: { type: 'number', minimum: 0.01 },
      couponFrequency: { type: 'string', enum: ['annual', 'semi-annual', 'quarterly'] },
    },
  },
};

export default async function bondRoutes(app: FastifyInstance) {
  app.post<{ Body: BondRequest }>('/api/bonds/calculate', { schema: calculateSchema }, async (request) => {
    const result = calculateBond(request.body);
    return result;
  });
}
