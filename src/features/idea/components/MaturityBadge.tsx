import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaturityStage } from '../types';

interface MaturityBadgeProps {
  maturity: MaturityStage;
}

export const MaturityBadge: React.FC<MaturityBadgeProps> = ({ maturity }) => {
  const getBadgeStyle = () => {
    switch (maturity) {
      case MaturityStage.DOT:
        return { text: '●', color: '#8E8E93' }; // gray
      case MaturityStage.LINE:
        return { text: '━', color: '#FFCC00' }; // yellow
      case MaturityStage.PARAGRAPH:
        return { text: '¶', color: '#007AFF' }; // blue
      case MaturityStage.PAGE:
        return { text: '📄', color: '#34C759' }; // green
      default:
        return { text: '?', color: '#8E8E93' };
    }
  };

  const { text, color } = getBadgeStyle();

  return (
    <View style={[styles.container, { borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 24,
    minWidth: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  }
});
