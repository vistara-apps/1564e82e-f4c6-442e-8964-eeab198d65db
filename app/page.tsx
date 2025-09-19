import { ChatInterface } from '../components/ChatInterface';
import { Header } from '../components/Header';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="chat-container">
        <ChatInterface />
      </div>
    </main>
  );
}
