import React, { useEffect, useState } from 'react';
import { 
  View, 
  FlatList, 
  StyleSheet, 
  SafeAreaView, 
  Alert, 
  RefreshControl, 
  Text, 
  StatusBar 
} from 'react-native';
import { useRouter } from 'expo-router';
import { useIdeaStore } from '../src/features/idea/store';
import { IdeaCard } from '../src/features/idea/components/IdeaCard';
import { EmptyState } from '../src/features/idea/components/EmptyState';
import { FAB } from '../src/features/idea/components/FAB';
import { Idea } from '../src/features/idea/types';

export default function IdeaListScreen() {
  const router = useRouter();
  const { ideas, loading, loadIdeas, addIdea, deleteIdea } = useIdeaStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadIdeas();
  }, [loadIdeas]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadIdeas();
    setRefreshing(false);
  }, [loadIdeas]);

  const handleCardPress = (id: string) => {
    router.push({
      pathname: '/idea/[id]',
      params: { id }
    });
  };

  const handleCardLongPress = (id: string, idea: Idea) => {
    Alert.alert(
      'Delete Idea',
      `Are you sure you want to delete "${idea.spark}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: () => deleteIdea(id) 
        },
      ]
    );
  };

  const handleFABSend = async (spark: string) => {
    const id = await addIdea(spark);
    router.push({
      pathname: '/idea/[id]',
      params: { id }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dots</Text>
      </View>

      <FlatList
        data={ideas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <IdeaCard 
            idea={item} 
            onPress={handleCardPress} 
            onLongPress={handleCardLongPress} 
          />
        )}
        ListEmptyComponent={!loading ? <EmptyState /> : null}
        contentContainerStyle={ideas.length === 0 ? styles.emptyList : styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      <FAB onSend={handleFABSend} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1C1C1E',
  },
  listContent: {
    padding: 16,
    paddingBottom: 100, // Space for FAB
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
