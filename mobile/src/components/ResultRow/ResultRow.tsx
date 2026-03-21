import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './ResultRow.styles';

interface ResultRowProps {
  label: string;
  value: string;
}

export function ResultRow({ label, value }: ResultRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}
