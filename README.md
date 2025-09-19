# BaseFlow Assistant

A conversational AI assistant for Base developers to get quick guidance and initiate building workflows on Base.

## Features

- **Intent-Based Onboarding**: AI greets users and asks what they need help with
- **Personalized Next Steps**: Tailored recommendations based on user queries
- **Guided Workflow Initiation**: Direct links to relevant Base documentation and tools
- **Contextual Resource Linking**: Proactive suggestions for Base guides and APIs

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Add your API keys:
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
   - `OPENAI_API_KEY`: Your OpenAI API key

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Architecture

- **Next.js 15** with App Router
- **MiniKit** for Base integration
- **OnchainKit** for Base components
- **OpenAI API** for conversational AI
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Key Components

- `ChatInterface`: Main chat component with message handling
- `ChatMessage`: Individual message display with link parsing
- `ChatInput`: Message input with send functionality
- `LinkCard`: Interactive cards for Base documentation links
- `Header`: App header with Base branding

## API Routes

- `/api/chat`: Handles chat messages and AI responses

## Deployment

This app is designed to run as a Base Mini App. Follow the Base Mini App deployment guidelines for production deployment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
