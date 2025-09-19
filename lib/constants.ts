export const BASE_RESOURCES: Record<string, { title: string; url: string; description: string }> = {
  minikit: {
    title: 'Base MiniKit Quickstart',
    url: 'https://docs.base.org/mini-apps/quickstart',
    description: 'Get started building Mini Apps on Base'
  },
  'thinking-social': {
    title: 'Thinking Social Guide',
    url: 'https://docs.base.org/guides/thinking-social',
    description: 'Design principles for social applications'
  },
  onchainkit: {
    title: 'OnchainKit Documentation',
    url: 'https://onchainkit.xyz',
    description: 'React components and utilities for onchain apps'
  },
  deploy: {
    title: 'Deploy Smart Contracts',
    url: 'https://docs.base.org/guides/deploy-smart-contracts',
    description: 'Learn how to deploy contracts on Base'
  },
  'chat-agents': {
    title: 'Chat Agents Guide',
    url: 'https://docs.base.org/guides/chat-agents',
    description: 'Build AI-powered chat experiences'
  }
};

export const INTENT_KEYWORDS = {
  'build-app': ['build app', 'create app', 'minikit', 'mini app', 'new app'],
  'analyze-website': ['analyze', 'website', 'integration', 'existing'],
  'deploy': ['deploy', 'deployment', 'contract', 'smart contract'],
  'feature-request': ['feature', 'request', 'suggestion', 'idea']
};

export const WELCOME_INTENTS = [
  'Build app',
  'Analyze website', 
  'Deploy',
  'Feature request'
];
