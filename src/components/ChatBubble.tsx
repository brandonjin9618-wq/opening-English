import type { ChatMessage } from '@/types';
import { CorrectionCard } from './CorrectionCard';

export function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[86%] rounded-[1.7rem] px-4 py-3 shadow-cartoon ${isUser ? 'bg-gradient-to-br from-sky-400 to-blue-500 text-white' : 'bg-white/90 text-slate-700'}`}>
        <p className="text-sm font-black">{isUser ? 'You' : 'Mia'}</p>
        <p className="mt-1 text-base font-bold">{message.content}</p>
        {!isUser ? <CorrectionCard correction={message.correction} explanation={message.explanation} /> : null}
      </div>
    </div>
  );
}
