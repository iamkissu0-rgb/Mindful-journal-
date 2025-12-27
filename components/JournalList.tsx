
import React from 'react';
import { JournalEntry } from '../types';

interface JournalListProps {
  entries: JournalEntry[];
  onEdit: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
  onCreate: () => void;
}

const JournalList: React.FC<JournalListProps> = ({ entries, onEdit, onDelete, onCreate }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-800 tracking-tight serif">Your Journey</h2>
          <p className="text-slate-400 mt-2 font-medium">Capture thoughts, feelings, and progress.</p>
        </div>
        <button 
          onClick={onCreate}
          className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-8 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-sky-100 font-bold active:scale-95"
        >
          <i className="fa-solid fa-feather-pointed"></i>
          <span>New Entry</span>
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="bg-slate-50/50 border-2 border-dashed border-slate-100 rounded-[2.5rem] p-16 text-center">
          <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto mb-6 text-slate-200">
            <i className="fa-solid fa-book-open text-3xl"></i>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 tracking-tight">An empty page...</h3>
          <p className="text-slate-400 mt-3 font-medium max-w-xs mx-auto">Your story starts here. What's on your mind today?</p>
          <button 
            onClick={onCreate}
            className="mt-8 text-[#0ea5e9] font-bold hover:text-sky-700 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            Create your first entry
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {entries.map((entry) => (
            <div 
              key={entry.id} 
              className="group bg-white rounded-[2rem] p-8 border border-slate-100 hover:border-sky-100 transition-all hover:shadow-2xl hover:shadow-sky-100/30 flex flex-col h-full relative overflow-hidden"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">
                  {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                {entry.mood && (
                  <span className="px-4 py-1.5 bg-sky-50 text-[#0ea5e9] rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {entry.mood}
                  </span>
                )}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-[#0ea5e9] transition-colors line-clamp-1 leading-tight">
                {entry.title || "Untitled Entry"}
              </h3>
              <p className="text-slate-500 text-base line-clamp-3 mb-8 flex-grow leading-relaxed font-medium opacity-80">
                {entry.content}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <button 
                  onClick={() => onEdit(entry)}
                  className="text-sm font-bold text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-2"
                >
                  <i className="fa-regular fa-pen-to-square text-xs"></i>
                  View & Edit
                </button>
                <button 
                  onClick={() => {
                    if(confirm("Are you sure you want to delete this memory?")) onDelete(entry.id);
                  }}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-slate-200 hover:text-red-400 hover:bg-red-50 transition-all"
                  title="Delete Entry"
                >
                  <i className="fa-solid fa-trash-can text-xs"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JournalList;
