import { Idea, Message, MaturityStage } from '../features/idea/types';
import { FEATURES } from '../config/features';
import mockResponses from '../mock/llm-responses.json';

/**
 * Get next question from LLM
 */
export async function getNextQuestion(idea: Idea, messages: Message[]): Promise<string> {
  if (FEATURES.MOCK_LLM) {
    return getMockResponse(idea.maturity, messages.length);
  }
  return callLiveAPI(idea, messages);
}

/**
 * Deterministic mock response logic per § 7
 */
function getMockResponse(maturity: MaturityStage, turnCount: number): string {
  // Map turnCount to keys in mockResponses
  // dot_turn_0, dot_turn_2, etc.
  
  if (maturity === MaturityStage.DOT) {
    if (turnCount <= 1) return mockResponses.dot_turn_0;
    if (turnCount <= 3) return mockResponses.dot_turn_2;
  } else if (maturity === MaturityStage.LINE) {
    if (turnCount <= 5) return mockResponses.line_turn_4;
    if (turnCount <= 7) return mockResponses.line_turn_6;
  } else if (maturity === MaturityStage.PARAGRAPH) {
    if (turnCount <= 9) return mockResponses.paragraph_turn_8;
    if (turnCount <= 11) return mockResponses.paragraph_turn_10;
  }
  
  return mockResponses.fallback;
}

/**
 * Placeholder for live API call
 */
async function callLiveAPI(idea: Idea, messages: Message[]): Promise<string> {
  // Deferred to v0.2
  // For now, respect the timeout and return mock fallback
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockResponses.fallback);
    }, 1000); // 1s delay
  });
}
