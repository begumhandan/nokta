import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Idea } from '../types';
import { MaturityBadge } from './MaturityBadge';

interface IdeaCardProps {
  idea: Idea;
  onPress: (id: string) => void;
  onLongPress: (id: string, idea: Idea) => void;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onPress, onLongPress }) => {
  const getPreviewText = (text: string, maxLength: number = 80) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const getTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60) ;
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => onPress(idea.id)}
      onLongPress={() => onLongPress(idea.id, idea)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>{idea.title}</Text>
        <MaturityBadge maturity={idea.maturity} />
      </View>
      <Text style={styles.spark} numberOfLines={2}>{getPreviewText(idea.spark)}</Text>
      <View style={styles.footer}>
        <Text style={styles.time}>{getTimeAgo(idea.updatedAt)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
    color: '#1C1C1E',
  },
  spark: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  time: {
    fontSize: 12,
    color: '#C7C7CC',
  }
});
