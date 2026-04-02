import React, { useEffect, useRef } from 'react';
import { 
  View, 
  FlatList, 
  StyleSheet, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform, 
  Alert,
  StatusBar
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useIdeaStore } from '../../src/features/idea/store';
import { ChatBubble } from '../../src/features/idea/components/ChatBubble';
import { MessageInput } from '../../src/features/idea/components/MessageInput';
import { MaturityProgress } from '../../src/features/idea/components/MaturityProgress';
import { SpecPreviewButton } from '../../src/features/idea/components/SpecPreviewButton';
import { MaturityStage, MATURITY_RULES } from '../../src/features/idea/types';

export default function IdeaChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { 
    currentIdea, 
    setCurrentIdea, 
    addMessage, 
    generateResponse,
    thinking,
    updateMaturity, 
    updateSpec 
  } = useIdeaStore();
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (id) {
      setCurrentIdea(id);
    }
  }, [id, setCurrentIdea]);

  useEffect(() => {
    // Initial message from assistant if empty
    if (currentIdea && currentIdea.messages.length === 0 && !thinking) {
      generateResponse(currentIdea.id);
    }
  }, [currentIdea, thinking, generateResponse]);

  const handleUserSend = async (content: string) => {
    if (!currentIdea) return;
    
    // 1. Add user message
    await addMessage(currentIdea.id, content, 'user');
    
    // 2. Check maturity transition
    checkMaturityTransition(currentIdea.maturity, currentIdea.messages.length + 1);
    
    // 3. Update spec (mock logic)
    updateSpecFieldBasedOnTurn(currentIdea.messages.length + 1, content);

    // 4. Trigger assistant response
    try {
      await generateResponse(currentIdea.id);
    } catch (error) {
      Alert.alert('Error', 'Failed to get response');
    }
  };

  const checkMaturityTransition = (currentMaturity: MaturityStage, totalTurns: number) => {
    if (!currentIdea) return;
    
    const rule = MATURITY_RULES.find(r => r.from === currentMaturity);
    if (rule && totalTurns >= rule.minTurns) {
      const nextMaturity = rule.to;
      updateMaturity(currentIdea.id, nextMaturity);
      Alert.alert('Evolution! 🎉', `Your idea is now a ${nextMaturity}!`);
    }
  };

  const updateSpecFieldBasedOnTurn = (turnCount: number, content: string) => {
    if (!currentIdea) return;
    if (turnCount === 2) updateSpec(currentIdea.id, { problem: content });
    else if (turnCount === 4) updateSpec(currentIdea.id, { audience: content });
    else if (turnCount === 6) updateSpec(currentIdea.id, { solution: content });
    else if (turnCount === 8) updateSpec(currentIdea.id, { successMetrics: content });
    else if (turnCount === 10) updateSpec(currentIdea.id, { effortEstimate: content });
    else if (turnCount === 12) updateSpec(currentIdea.id, { uniqueness: content });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <MaturityProgress currentMaturity={currentIdea?.maturity || MaturityStage.DOT} />
      
      <SpecPreviewButton id={id!} maturity={currentIdea?.maturity || MaturityStage.DOT} />

      <FlatList
        ref={flatListRef}
        data={currentIdea?.messages || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <MessageInput onSend={handleUserSend} disabled={thinking} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  listContent: {
    paddingVertical: 20,
    paddingBottom: 40,
  },
});
