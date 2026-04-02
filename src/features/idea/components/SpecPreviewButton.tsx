import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MaturityStage } from '../types';

interface SpecPreviewButtonProps {
  id: string;
  maturity: MaturityStage;
}

export const SpecPreviewButton: React.FC<SpecPreviewButtonProps> = ({ id, maturity }) => {
  const router = useRouter();
  
  if (maturity === MaturityStage.DOT || maturity === MaturityStage.LINE) {
    return null;
  }

  return (
    <TouchableOpacity 
      style={styles.button}
      onPress={() => router.push({
        pathname: '/idea/spec/[id]',
        params: { id }
      })}
    >
      <Text style={styles.text}>View Spec Card 📄</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#34C759', // green
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    position: 'absolute',
    top: 80, // Under progress bar
    alignSelf: 'center',
    zIndex: 10,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  }
});
