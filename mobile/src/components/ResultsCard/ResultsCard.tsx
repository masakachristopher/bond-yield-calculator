import React from 'react';
import { View, Text } from 'react-native';
import { CURRENCY_SYMBOL } from '../../constants/currency';
import { ResultRow } from '../ResultRow/ResultRow';
import { styles } from './ResultsCard.styles';
import { BondResult } from '../../types/api/bond';

interface ResultsCardProps {
  result: BondResult;
}

export function ResultsCard({ result }: ResultsCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Results</Text>

      <ResultRow label="Current Yield" value={`${result.currentYield.toFixed(4)}%`} />
      <ResultRow label="Yield to Maturity (YTM)" value={`${result.yieldToMaturity.toFixed(4)}%`} />
      <ResultRow label="Total Interest Earned" value={`${CURRENCY_SYMBOL} ${result.totalInterestEarned.toLocaleString()}`} />

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {result.premiumOrDiscount === 'par'
            ? 'Trading at Par'
            : `Trading at ${result.premiumOrDiscount === 'premium' ? 'Premium' : 'Discount'} — ${CURRENCY_SYMBOL} ${result.premiumDiscountAmount.toLocaleString()} ${result.premiumOrDiscount === 'premium' ? 'above' : 'below'} face value`}
        </Text>
      </View>
    </View>
  );
}
