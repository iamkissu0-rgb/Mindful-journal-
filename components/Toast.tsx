
import React, { useEffect } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  text: string;
}

interface ToastProps {
  messages: ToastMessage[];
  onRemove: (id: string) => void;
}

const Toast: React.FC<ToastProps> = ({ messages, onRemove }) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-3 pointer-events-none">
      {messages.map((msg) => (
        <ToastItem key={msg.id} message={msg} onRemove={onRemove} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ message: ToastMessage; onRemove: (id: string) => void }> = ({ message, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(message.id), 4000);
    return () => clearTimeout(timer);
  }, [message.id, onRemove]);

  const icons = {
    success: 'fa-circle-check text-emerald-500',
    error: 'fa-circle-xmark text-red-500',
    info: 'fa-circle-info text-sky-500',
  };

  const bgColors = {
    success: 'bg-emerald-50 border-emerald-100',
    error: 'bg-red-50 border-red-100',
    info: 'bg-sky-50 border-sky-100',
  };

  return (
    <div className={`pointer-events-auto px-6 py-3.5 rounded-2xl border shadow-xl shadow-slate-200/50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300 ${bgColors[message.type]}`}>
      <i className={`fa-solid ${icons[message.type]}`}></i>
      <span className="text-sm font-bold text-slate-700">{message.text}</span>
    </div>
  );
};

export default Toast;
