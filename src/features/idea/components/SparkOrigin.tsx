import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface SparkOriginProps {
  spark: string;
}

export const SparkOrigin: React.FC<SparkOriginProps> = ({ spark }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Your starting point:</Text>
      <View style={styles.bubble}>
        <Text style={styles.text}>"{spark}"</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8E8E93',
    textTransform: 'uppercase',
    marginBottom: 8,
    letterSpacing: 1,
  },
  bubble: {
    padding: 12,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderStyle: 'dashed',
  },
  text: {
    fontSize: 14,
    color: '#8E8E93',
    fontStyle: 'italic',
    textAlign: 'center',
  }
});
