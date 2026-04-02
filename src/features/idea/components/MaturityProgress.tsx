import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { MaturityStage } from '../types';

interface MaturityProgressProps {
  currentMaturity: MaturityStage;
}

const STAGES = [
  { id: MaturityStage.DOT, label: 'Dot', icon: '●' },
  { id: MaturityStage.LINE, label: 'Line', icon: '━' },
  { id: MaturityStage.PARAGRAPH, label: 'Paragraph', icon: '¶' },
  { id: MaturityStage.PAGE, label: 'Page', icon: '📄' },
];

export const MaturityProgress: React.FC<MaturityProgressProps> = ({ currentMaturity }) => {
  const currentIndex = STAGES.findIndex(s => s.id === currentMaturity);

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        {STAGES.map((stage, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          return (
            <React.Fragment key={stage.id}>
              <View style={styles.stageContainer}>
                <View 
                  style={[
                    styles.node, 
                    isActive && styles.nodeActive,
                    isCurrent && styles.nodeCurrent
                  ]}
                >
                  <Text 
                    style={[
                      styles.nodeText, 
                      isActive && styles.nodeTextActive
                    ]}
                  >
                    {stage.icon}
                  </Text>
                </View>
                <Text 
                  style={[
                    styles.label, 
                    isActive && styles.labelActive
                  ]}
                >
                  {stage.label}
                </Text>
              </View>
              {index < STAGES.length - 1 && (
                <View 
                  style={[
                    styles.line, 
                    index < currentIndex && styles.lineActive
                  ]} 
                />
              )}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    paddingHorizontal: 20,
  },
  track: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stageContainer: {
    alignItems: 'center',
    zIndex: 1,
  },
  node: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
  },
  nodeActive: {
    backgroundColor: '#007AFF', // blue
    borderColor: '#007AFF',
  },
  nodeCurrent: {
    transform: [{ scale: 1.1 }],
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 4,
  },
  nodeText: {
    fontSize: 16,
    color: '#8E8E93',
  },
  nodeTextActive: {
    color: '#FFFFFF',
  },
  label: {
    fontSize: 10,
    color: '#8E8E93',
    marginTop: 4,
  },
  labelActive: {
    color: '#1C1C1E',
    fontWeight: '600',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#E5E5EA',
    marginHorizontal: -4,
    marginTop: -16, // Adjust to line up with middle of nodes
  },
  lineActive: {
    backgroundColor: '#007AFF', // blue
  }
});
