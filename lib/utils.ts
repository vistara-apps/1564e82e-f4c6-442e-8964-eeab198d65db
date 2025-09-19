import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwindcss-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(date: Date): string {
  return date.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

export function detectIntent(message: string): string | null {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('build') || lowerMessage.includes('create') || lowerMessage.includes('minikit')) {
    return 'build-app';
  }
  
  if (lowerMessage.includes('analyze') || lowerMessage.includes('website') || lowerMessage.includes('integration')) {
    return 'analyze-website';
  }
  
  if (lowerMessage.includes('deploy') || lowerMessage.includes('contract')) {
    return 'deploy';
  }
  
  if (lowerMessage.includes('feature') || lowerMessage.includes('request') || lowerMessage.includes('suggestion')) {
    return 'feature-request';
  }
  
  return null;
}

export function extractUrls(text: string): string[] {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
