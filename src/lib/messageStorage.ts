import { ContactMessage } from '@/types/admin';

const STORAGE_KEY = 'contact_messages';

export const saveMessage = (message: ContactMessage): void => {
  try {
    const existingMessages = getMessages();
    const updatedMessages = [message, ...existingMessages];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMessages));
  } catch (error) {
    console.error('Error saving message to localStorage:', error);
  }
};

export const getMessages = (): ContactMessage[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading messages from localStorage:', error);
    return [];
  }
};

export const updateMessageStatus = (id: string, status: 'new' | 'read' | 'replied'): void => {
  try {
    const messages = getMessages();
    const updatedMessages = messages.map(msg => 
      msg.id === id ? { ...msg, status } : msg
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMessages));
  } catch (error) {
    console.error('Error updating message status:', error);
  }
};

export const deleteMessage = (id: string): void => {
  try {
    const messages = getMessages();
    const updatedMessages = messages.filter(msg => msg.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMessages));
  } catch (error) {
    console.error('Error deleting message:', error);
  }
};
