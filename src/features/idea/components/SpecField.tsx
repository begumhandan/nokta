import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SpecFieldProps {
  label: string;
  value: string | null;
  placeholder?: string;
}

export const SpecField: React.FC<SpecFieldProps> = ({ label, value, placeholder = 'Not yet defined' }) => {
  const isEmpty = !value || value.trim() === '';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, isEmpty && styles.placeholder]}>
        {isEmpty ? placeholder : value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8E8E93',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 16,
    color: '#1C1C1E',
    lineHeight: 22,
  },
  placeholder: {
    color: '#D1D1D6',
    fontStyle: 'italic',
  }
});
