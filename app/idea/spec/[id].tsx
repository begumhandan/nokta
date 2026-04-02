import React, { useEffect } from 'react';
import { 
  ScrollView, 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  StatusBar,
  TouchableOpacity
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useIdeaStore } from '../../../src/features/idea/store';
import { SpecField } from '../../../src/features/idea/components/SpecField';
import { SparkOrigin } from '../../../src/features/idea/components/SparkOrigin';
import { ShareButton } from '../../../src/features/idea/components/ShareButton';
import { MaturityBadge } from '../../../src/features/idea/components/MaturityBadge';
import { MaturityStage } from '../../../src/features/idea/types';

export default function IdeaSpecScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { currentIdea, setCurrentIdea } = useIdeaStore();

  useEffect(() => {
    if (id) {
      setCurrentIdea(id);
    }
  }, [id, setCurrentIdea]);

  if (!currentIdea) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text>Loading idea spec...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const spec = currentIdea.spec || {
    problem: '',
    audience: '',
    solution: '',
    successMetrics: '',
    effortEstimate: '',
    uniqueness: '',
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backBtnText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{currentIdea.title}</Text>
        <MaturityBadge maturity={currentIdea.maturity} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <SparkOrigin spark={currentIdea.spark} />

        <SpecField label="Problem" value={spec.problem} />
        <SpecField label="Audience" value={spec.audience} />
        <SpecField label="Solution" value={spec.solution} />
        <SpecField label="Success Metrics" value={spec.successMetrics} />
        <SpecField label="Effort Estimate" value={spec.effortEstimate} />
        <SpecField label="Uniqueness" value={spec.uniqueness} />

        <ShareButton idea={currentIdea} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  backBtn: {
    padding: 8,
    marginRight: 12,
  },
  backBtnText: {
    fontSize: 20,
    color: '#8E8E93',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    color: '#1C1C1E',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 0,
  }
});
