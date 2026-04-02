import React from 'react';
import { render, fireEvent, waitFor, screen } from '@testing-library/react-native';
import { MaturityStage } from '../types';

// Mock Router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({ id: 'test-id-123' }),
}));

// Mock Store
jest.mock('../store', () => ({
  useIdeaStore: jest.fn(),
}));

import { useIdeaStore } from '../store';
import IdeaListScreen from '../../../../app/index';
import IdeaChatScreen from '../../../../app/idea/[id]';

describe('Golden Flow Tests', () => {
  const mockAddIdea = jest.fn();
  const mockLoadIdeas = jest.fn();
  const mockSetCurrentIdea = jest.fn();
  const mockAddMessage = jest.fn();
  const mockGenerateResponse = jest.fn();
  const mockUpdateMaturity = jest.fn();
  const mockUpdateSpec = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
    (useIdeaStore as unknown as jest.Mock).mockReturnValue({
      ideas: [],
      loading: false,
      thinking: false,
      loadIdeas: mockLoadIdeas,
      addIdea: mockAddIdea,
      addMessage: mockAddMessage,
      generateResponse: mockGenerateResponse,
      setCurrentIdea: mockSetCurrentIdea,
      updateMaturity: mockUpdateMaturity,
      updateSpec: mockUpdateSpec,
      currentIdea: {
        id: 'test-id-123',
        spark: 'drone delivery',
        maturity: MaturityStage.DOT,
        messages: [],
        spec: null,
        updatedAt: new Date().toISOString(),
      }
    });
  });

  test('Create Idea Flow: user can create a new idea from spark', async () => {
    render(<IdeaListScreen />);
    
    const fab = screen.getByTestId('fab-button');
    fireEvent.press(fab);
    
    const input = screen.getByTestId('spark-input');
    fireEvent.changeText(input, 'drone delivery');
    
    const submit = screen.getByTestId('spark-submit');
    fireEvent.press(submit);
    
    expect(mockAddIdea).toHaveBeenCalledWith('drone delivery');
  });

  test('Refinement Flow: system asks questions when chat opens', async () => {
    render(<IdeaChatScreen />);
    
    await waitFor(() => {
      expect(mockSetCurrentIdea).toHaveBeenCalledWith('test-id-123');
      expect(mockGenerateResponse).toHaveBeenCalledWith('test-id-123');
    });
  });
});
