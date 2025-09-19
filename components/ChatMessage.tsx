'use client';

import { LinkCard } from './LinkCard';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  
  // Parse content for links and format
  const formatContent = (content: string) => {
    const parts = content.split('\n');
    const elements: JSX.Element[] = [];
    
    parts.forEach((part, index) => {
      // Check for URLs
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      const urls = part.match(urlRegex);
      
      if (urls) {
        urls.forEach(url => {
          const linkTitle = getLinkTitle(url);
          elements.push(
            <LinkCard key={`${message.id}-link-${index}`} url={url} title={linkTitle} />
          );
        });
        // Remove URL from text
        part = part.replace(urlRegex, '').trim();
      }
      
      if (part) {
        // Format bold text
        const formattedPart = part.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        elements.push(
          <p key={`${message.id}-text-${index}`} 
             className="mb-2 last:mb-0" 
             dangerouslySetInnerHTML={{ __html: formattedPart }} />
        );
      }
    });
    
    return elements;
  };

  const getLinkTitle = (url: string): string => {
    if (url.includes('mini-apps/quickstart')) return 'Base MiniKit Quickstart';
    if (url.includes('thinking-social')) return 'Thinking Social Guide';
    if (url.includes('onchainkit.xyz')) return 'OnchainKit Documentation';
    if (url.includes('deploy-smart-contracts')) return 'Deploy Smart Contracts';
    return 'Base Documentation';
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`message-bubble ${isUser ? 'message-user' : 'message-assistant'}`}>
        {isUser ? (
          <p>{message.content}</p>
        ) : (
          <div className="space-y-2">
            {formatContent(message.content)}
          </div>
        )}
        <div className={`text-xs mt-2 ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
