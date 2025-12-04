import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Sparkles, Loader2, MessageSquare } from 'lucide-react';
import { sendChatQuery } from '../services/geminiService';

interface AIChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AIChatPanel: React.FC<AIChatPanelProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '你好！我是坤维智能助手。你可以问我任何关于虫害识别、管理标准或应急处理的问题。' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg = inputText.trim();
    setInputText('');
    
    // Add user message
    const newMessages: Message[] = [...messages, { role: 'user', text: userMsg }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Get AI response
      const history = messages.slice(1); // Exclude initial greeting if needed, or keep it
      const responseText = await sendChatQuery(history, userMsg);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: '抱歉，遇到了一点小问题，请重试。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg h-[600px] flex flex-col overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200 ring-1 ring-black/5">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1D1D1F] to-[#424245] p-4 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-full">
               <Sparkles className="w-5 h-5 text-yellow-300" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight">AI 随时问</h3>
              <p className="text-[10px] text-gray-300">虫害管理专家 24/7 在线</p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-1.5 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F5F5F7] custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-[#0071e3] text-white' : 'bg-white text-[#1D1D1F] border border-gray-200'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-[#0071e3] text-white rounded-br-none' 
                  : 'bg-white text-[#1D1D1F] border border-gray-100 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-white text-[#1D1D1F] border border-gray-200 flex items-center justify-center shrink-0">
                <Bot size={16} />
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none border border-gray-100 shadow-sm flex items-center gap-2">
                 <Loader2 className="w-4 h-4 animate-spin text-[#0071e3]" />
                 <span className="text-xs text-gray-400">正在思考...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 shrink-0">
          <div className="relative flex items-end gap-2 bg-[#F5F5F7] p-2 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-[#0071e3] focus-within:ring-2 focus-within:ring-[#0071e3]/10 transition-all">
             <textarea
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               onKeyDown={handleKeyPress}
               placeholder="问点什么... (例如：如何防治德国小蠊？)"
               className="w-full bg-transparent border-none text-sm text-[#1D1D1F] focus:ring-0 resize-none max-h-24 py-2 px-2"
               rows={1}
               style={{ minHeight: '40px' }}
             />
             <button 
               onClick={handleSendMessage}
               disabled={!inputText.trim() || isLoading}
               className="p-2 bg-[#0071e3] text-white rounded-xl hover:bg-[#0077ED] disabled:opacity-50 disabled:cursor-not-allowed transition-colors mb-0.5"
             >
               <Send size={16} />
             </button>
          </div>
          <div className="text-center mt-2">
             <p className="text-[10px] text-gray-400">AI 生成内容可能不准确，请结合专业建议。</p>
          </div>
        </div>

      </div>
    </div>
  );
};