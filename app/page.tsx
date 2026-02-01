'use client';

import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useState } from 'react';
import { useChat } from '@ai-sdk/react';

export default function ChatPage() {
  // 1. Manually manage your input state
  const [input, setInput] = useState('');

  // 2. useChat now returns sendMessage and status instead of handlers
  const { messages, sendMessage, status } = useChat();

  // 3. isLoading is now replaced by checking the status
  const isGenerating = status === 'submitted' || status === 'streaming';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isGenerating) return;

    // 4. Use sendMessage to trigger the AI
    await sendMessage({ text: input });
    setInput(''); // Clear the input manually
  };

  return (
    <div className="flex flex-col w-full max-w-2xl py-24 mx-auto px-6 bg-white min-h-screen">
      <section className="flex-1 space-y-6 mb-32">
        {messages.map(m => (
          <div key={m.id} className="mb-8">
            <strong className="block mb-2">{m.role === 'user' ? 'You' : 'AI'}</strong>

            {/* The 'prose' class is the magic that adds spacing and font sizes */}
            <article className="prose prose-slate max-w-none">
              {m.parts.map((part, i) => (
                part.type === 'text' ? (
                  <Markdown key={i} remarkPlugins={[remarkGfm]}>
                    {part.text}
                  </Markdown>
                ) : null
              ))}
            </article>
          </div>
        ))}
      </section>

      <form onSubmit={handleSubmit} className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto relative flex gap-2">
          <input
            className="flex-1 p-4 border border-slate-200 rounded-2xl text-slate-900 focus:ring-2 focus:ring-blue-500"
            value={input}
            placeholder="Type your message..."
            onChange={(e) => setInput(e.target.value)} // Manual change handler
            disabled={isGenerating}
          />
          <button
            type="submit"
            disabled={isGenerating || !input.trim()}
            className="px-6 bg-blue-600 text-white rounded-2xl font-bold disabled:opacity-50"
          >
            {isGenerating ? '...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  );
}