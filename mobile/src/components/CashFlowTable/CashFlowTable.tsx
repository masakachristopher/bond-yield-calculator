import React from 'react';
import { View, Text } from 'react-native';
import { CURRENCY_SYMBOL } from '../../constants/currency';
import { styles } from './CashFlowTable.styles';
import { CashFlowEntry } from '../../types/api/bond';
import { formatNumber } from '../../utils/helpers';

interface CashFlowTableProps {
  schedule: CashFlowEntry[];
}

export function CashFlowTable({ schedule }: CashFlowTableProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Cash Flow Schedule</Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, styles.colPeriod]}>#</Text>
        <Text style={[styles.tableHeaderText, styles.colDate]}>Date</Text>
        <Text style={[styles.tableHeaderText, styles.colAmount]}>Coupon ({CURRENCY_SYMBOL})</Text>
        <Text style={[styles.tableHeaderText, styles.colAmount]}>Cumulative ({CURRENCY_SYMBOL})</Text>
        <Text style={[styles.tableHeaderText, styles.colAmount]}>Principal ({CURRENCY_SYMBOL})</Text>
      </View>

      {schedule.map((entry) => (
        <View
          key={entry.period}
          style={[styles.tableRow, entry.period % 2 === 0 && styles.tableRowAlt]}>
          <Text style={[styles.tableCell, styles.colPeriod]}>{entry.period}</Text>
          <Text style={[styles.tableCell, styles.colDate]}>{entry.paymentDate}</Text>
          <Text style={[styles.tableCell, styles.colAmount]}>
            {formatNumber(entry.couponPayment)}
          </Text>
          <Text style={[styles.tableCell, styles.colAmount]}>
            {formatNumber(entry.cumulativeInterest)}
          </Text>
          <Text style={[styles.tableCell, styles.colAmount]}>
            {formatNumber(entry.remainingPrincipal)}
          </Text>
        </View>
      ))}
    </View>
  );
}
