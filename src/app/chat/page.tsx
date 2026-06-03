'use client';

import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/AppLayout';
import { BigButton } from '@/components/BigButton';
import { ChatBubble } from '@/components/ChatBubble';
import { MascotCard } from '@/components/MascotCard';
import { useAppStore } from '@/store/useAppStore';

export default function ChatPage() {
  const [input, setInput] = useState('');
  const messages = useAppStore((state) => state.messages);
  const sendMessage = useAppStore((state) => state.sendMessage);
  const play = useAppStore((state) => state.play);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendMessage(input);
    setInput('');
  }

  return (
    <AppLayout>
      <div className="mb-5">
        <p className="font-black text-sky-500">Speaking</p>
        <h1 className="text-4xl font-black text-slate-800">AI口语对话</h1>
      </div>
      <MascotCard name="Mia" subtitle="会鼓励你的 AI 英语老师" />
      <div className="mt-5 space-y-4">
        {messages.map((message) => <ChatBubble key={message.id} message={message} />)}
      </div>
      <form onSubmit={handleSubmit} className="card-3d sticky bottom-24 mt-5 rounded-[2rem] bg-white/90 p-3 backdrop-blur-xl">
        <div className="flex gap-2">
          <button type="button" onClick={() => play('click')} className="h-14 w-14 rounded-2xl bg-violet-100 text-2xl shadow-cartoon">🎙️</button>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Type: I like traveling."
            className="min-w-0 flex-1 rounded-2xl bg-sky-50 px-4 text-base font-bold outline-none ring-sky-200 focus:ring-4"
          />
          <BigButton type="submit" className="h-14 px-4 py-0" tone="blue">发送</BigButton>
        </div>
      </form>
    </AppLayout>
  );
}
