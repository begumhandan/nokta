import AsyncStorage from '@react-native-async-storage/async-storage';
import { Idea } from '../types';

const STORAGE_KEYS = {
  IDEAS_LIST: '@nokta/ideas',
  IDEA_PREFIX: '@nokta/idea/',
};

export const storageService = {
  /**
   * Save an idea to AsyncStorage
   */
  async saveIdea(idea: Idea): Promise<void> {
    try {
      // 1. Save the idea content
      await AsyncStorage.setItem(
        `${STORAGE_KEYS.IDEA_PREFIX}${idea.id}`,
        JSON.stringify(idea)
      );

      // 2. Update the ID list
      const idListStr = await AsyncStorage.getItem(STORAGE_KEYS.IDEAS_LIST);
      let idList: string[] = idListStr ? JSON.parse(idListStr) : [];
      
      if (!idList.includes(idea.id)) {
        idList.push(idea.id);
        await AsyncStorage.setItem(STORAGE_KEYS.IDEAS_LIST, JSON.stringify(idList));
      }
    } catch (error) {
      console.error('Error saving idea:', error);
      throw error;
    }
  },

  /**
   * Load a single idea by ID
   */
  async loadIdea(id: string): Promise<Idea | null> {
    try {
      const data = await AsyncStorage.getItem(`${STORAGE_KEYS.IDEA_PREFIX}${id}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading idea:', error);
      return null;
    }
  },

  /**
   * Load all ideas from storage
   */
  async loadAllIdeas(): Promise<Idea[]> {
    try {
      const idListStr = await AsyncStorage.getItem(STORAGE_KEYS.IDEAS_LIST);
      if (!idListStr) return [];
      
      const idList: string[] = JSON.parse(idListStr);
      const ideasPromises = idList.map(id => this.loadIdea(id));
      const ideas = await Promise.all(ideasPromises);
      
      // Filter out nulls and sort by updatedAt desc
      return (ideas.filter(idea => idea !== null) as Idea[])
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    } catch (error) {
      console.error('Error loading all ideas:', error);
      return [];
    }
  },

  /**
   * Delete an idea from storage
   */
  async deleteIdea(id: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`${STORAGE_KEYS.IDEA_PREFIX}${id}`);
      
      const idListStr = await AsyncStorage.getItem(STORAGE_KEYS.IDEAS_LIST);
      if (idListStr) {
        let idList: string[] = JSON.parse(idListStr);
        idList = idList.filter(item => item !== id);
        await AsyncStorage.setItem(STORAGE_KEYS.IDEAS_LIST, JSON.stringify(idList));
      }
    } catch (error) {
      console.error('Error deleting idea:', error);
      throw error;
    }
  }
};
