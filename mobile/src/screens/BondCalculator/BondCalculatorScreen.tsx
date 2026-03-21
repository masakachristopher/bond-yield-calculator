import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { calculateBond } from '../../api/bond';
import { InputField } from '../../components/InputField/InputField';
import { ResultsCard } from '../../components/ResultsCard/ResultsCard';
import { CashFlowTable } from '../../components/CashFlowTable/CashFlowTable';
import { styles } from './BondCalculatorScreen.styles';
import { CURRENCY_SYMBOL } from '../../constants/currency';
import { FREQUENCY_OPTIONS, DEFAULT_BOND_VALUES } from '../../constants/bond';
import { BondRequest, BondResult } from '../../types/api/bond';

export default function BondCalculatorScreen() {
  const [faceValue, setFaceValue] = useState(DEFAULT_BOND_VALUES.faceValue);
  const [couponRate, setCouponRate] = useState(DEFAULT_BOND_VALUES.couponRate);
  const [marketPrice, setMarketPrice] = useState(DEFAULT_BOND_VALUES.marketPrice);
  const [yearsToMaturity, setYearsToMaturity] = useState(DEFAULT_BOND_VALUES.yearsToMaturity);
  const [couponFrequency, setCouponFrequency] = useState(DEFAULT_BOND_VALUES.couponFrequency);
  const [result, setResult] = useState<BondResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReset = () => {
    setFaceValue(DEFAULT_BOND_VALUES.faceValue);
    setCouponRate(DEFAULT_BOND_VALUES.couponRate);
    setMarketPrice(DEFAULT_BOND_VALUES.marketPrice);
    setYearsToMaturity(DEFAULT_BOND_VALUES.yearsToMaturity);
    setCouponFrequency(DEFAULT_BOND_VALUES.couponFrequency);
    setResult(null);
  };

  const handleCalculate = async () => {
    const input: BondRequest = {
      faceValue: parseFloat(faceValue),
      annualCouponRate: parseFloat(couponRate),
      marketPrice: parseFloat(marketPrice),
      yearsToMaturity: parseFloat(yearsToMaturity),
      couponFrequency,
    };

    if (Object.values(input).some((v) => typeof v === 'number' && (isNaN(v) || v <= 0))) {
      Alert.alert('Invalid Input', 'Please enter valid positive numbers for all fields.');
      return;
    }

    setLoading(true);
    try {
      const data = await calculateBond(input);
      setResult(data);
    } catch (err) {
      Alert.alert('Error', err instanceof Error ? err.message : 'Calculation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
      <ScrollView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Bond Details</Text>

          <InputField label={`Face Value (${CURRENCY_SYMBOL})`} value={faceValue} onChangeText={setFaceValue} formatted />
          <InputField label="Annual Coupon Rate (%)" value={couponRate} onChangeText={setCouponRate} />
          <InputField label={`Market Price (${CURRENCY_SYMBOL})`} value={marketPrice} onChangeText={setMarketPrice} formatted />
          <InputField label="Years to Maturity" value={yearsToMaturity} onChangeText={setYearsToMaturity} />

          <Text style={styles.label}>Coupon Frequency</Text>
          <View style={styles.frequencyRow}>
            {FREQUENCY_OPTIONS.map(({ value, label }) => (
              <TouchableOpacity
                key={value}
                style={[styles.frequencyBtn, couponFrequency === value && styles.frequencyBtnActive]}
                onPress={() => setCouponFrequency(value)}>
                <Text
                  style={[
                    styles.frequencyBtnText,
                    couponFrequency === value && styles.frequencyBtnTextActive,
                  ]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.calculateBtn} onPress={handleCalculate} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.calculateBtnText}>Calculate</Text>
              )}
            </TouchableOpacity>

            {result && (
              <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
                <Text style={styles.resetBtnText}>Reset</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {result && (
          <>
            <ResultsCard result={result} />
            <CashFlowTable schedule={result.cashFlowSchedule} />
          </>
        )}
      </ScrollView>
  );
}