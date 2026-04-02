import { create } from 'zustand';
import { Idea, Message, IdeaSpec, MaturityStage } from './types';
import { storageService } from './services/storage';
import { getNextQuestion } from '../../services/llm';

interface IdeaState {
  ideas: Idea[];
  currentIdea: Idea | null;
  loading: boolean;
  thinking: boolean;
  
  // Actions
  loadIdeas: () => Promise<void>;
  setCurrentIdea: (id: string | null) => Promise<void>;
  addIdea: (spark: string) => Promise<string>;
  addMessage: (id: string, content: string, role: 'user' | 'assistant') => Promise<void>;
  generateResponse: (id: string) => Promise<void>;
  updateMaturity: (id: string, maturity: MaturityStage) => Promise<void>;
  updateSpec: (id: string, spec: Partial<IdeaSpec>) => Promise<void>;
  deleteIdea: (id: string) => Promise<void>;
}

export const useIdeaStore = create<IdeaState>((set, get) => ({
  ideas: [],
  currentIdea: null,
  loading: false,
  thinking: false,

  loadIdeas: async () => {
    set({ loading: true });
    try {
      const ideas = await storageService.loadAllIdeas();
      set({ ideas, loading: false });
    } catch (error) {
      console.error('Failed to load ideas', error);
      set({ loading: false });
    }
  },

  setCurrentIdea: async (id: string | null) => {
    if (!id) {
      set({ currentIdea: null });
      return;
    }
    const idea = await storageService.loadIdea(id);
    set({ currentIdea: idea });
  },

  addIdea: async (spark: string) => {
    const id = Date.now().toString();
    const newIdea: Idea = {
      id,
      title: 'New Idea',
      spark,
      maturity: MaturityStage.DOT,
      messages: [],
      spec: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await storageService.saveIdea(newIdea);
    set(state => ({
      ideas: [newIdea, ...state.ideas],
      currentIdea: newIdea
    }));
    return id;
  },

  addMessage: async (id: string, content: string, role: 'user' | 'assistant') => {
    const idea = await storageService.loadIdea(id);
    if (!idea) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role,
      content,
      timestamp: new Date().toISOString(),
      turnNumber: idea.messages.length + 1,
    };

    const updatedIdea = {
      ...idea,
      messages: [...idea.messages, newMessage],
      updatedAt: new Date().toISOString(),
    };

    await storageService.saveIdea(updatedIdea);
    
    set(state => ({
      ideas: state.ideas.map(i => i.id === id ? updatedIdea : i),
      currentIdea: state.currentIdea?.id === id ? updatedIdea : state.currentIdea,
    }));
  },

  generateResponse: async (id: string) => {
    const idea = await storageService.loadIdea(id);
    if (!idea) return;

    set({ thinking: true });
    try {
      const question = await getNextQuestion(idea, idea.messages);
      await get().addMessage(id, question, 'assistant');
    } catch (error) {
      console.error('LLM error', error);
      throw error;
    } finally {
      set({ thinking: false });
    }
  },

  updateMaturity: async (id: string, maturity: MaturityStage) => {
    const idea = await storageService.loadIdea(id);
    if (!idea) return;

    const updatedIdea = {
      ...idea,
      maturity,
      updatedAt: new Date().toISOString(),
    };

    await storageService.saveIdea(updatedIdea);
    
    set(state => ({
      ideas: state.ideas.map(i => i.id === id ? updatedIdea : i),
      currentIdea: state.currentIdea?.id === id ? updatedIdea : state.currentIdea,
    }));
  },

  updateSpec: async (id: string, specUpdates: Partial<IdeaSpec>) => {
    const idea = await storageService.loadIdea(id);
    if (!idea) return;

    const updatedIdea = {
      ...idea,
      spec: idea.spec ? { ...idea.spec, ...specUpdates } : { 
        problem: '', audience: '', solution: '', successMetrics: '', effortEstimate: '', uniqueness: '',
        ...specUpdates 
      },
      updatedAt: new Date().toISOString(),
    };

    await storageService.saveIdea(updatedIdea);
    
    set(state => ({
      ideas: state.ideas.map(i => i.id === id ? updatedIdea : i),
      currentIdea: state.currentIdea?.id === id ? updatedIdea : state.currentIdea,
    }));
  },

  deleteIdea: async (id: string) => {
    await storageService.deleteIdea(id);
    set(state => ({
      ideas: state.ideas.filter(i => i.id !== id),
      currentIdea: state.currentIdea?.id === id ? null : state.currentIdea,
    }));
  }
}));
