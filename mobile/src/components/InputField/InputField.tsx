import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { styles } from './InputField.styles';
import { formatWithCommas, stripCommas } from '../../utils/helpers';

interface InputFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  formatted?: boolean;
}

export function InputField({ label, value, onChangeText, formatted = false }: InputFieldProps) {
  const displayValue = formatted ? formatWithCommas(value) : value;

  const handleChange = (text: string) => {
    const rawText = formatted ? stripCommas(text) : text;
    onChangeText(rawText);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={displayValue}
        onChangeText={handleChange}
        keyboardType="decimal-pad"
        placeholderTextColor="#999"
      />
    </View>
  );
}
