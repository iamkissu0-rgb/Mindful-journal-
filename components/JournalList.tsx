
import React, { useState, useMemo } from 'react';
import { JournalEntry } from '../types.ts';

interface JournalListProps {
  entries: JournalEntry[];
  onEdit: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
  onCreate: () => void;
}

const JournalList: React.FC<JournalListProps> = ({ entries, onEdit, onDelete, onCreate }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const moodStats = useMemo(() => {
    const stats: Record<string, number> = {};
    entries.forEach(entry => {
      if (entry.mood) {
        stats[entry.mood] = (stats[entry.mood] || 0) + 1;
      }
    });
    return Object.entries(stats).sort((a, b) => b[1] - a[1]);
  }, [entries]);

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => 
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [entries, searchQuery]);

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8">
        <div className="max-w-xl">
          <h2 className="text-5xl font-bold text-slate-800 tracking-tight serif leading-tight">Your Journey</h2>
          <p className="text-slate-400 mt-3 font-medium text-lg leading-relaxed">
            {entries.length > 0 
              ? `You've captured ${entries.length} memories so far. Keep going.`
              : "Every great story starts with a single word."}
          </p>
        </div>
        <button 
          onClick={onCreate}
          className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-10 py-4 rounded-[1.25rem] flex items-center justify-center gap-3 transition-all shadow-2xl shadow-sky-200/50 font-bold active:scale-95 group"
        >
          <i className="fa-solid fa-feather-pointed group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"></i>
          <span>New Entry</span>
        </button>
      </div>

      {entries.length > 0 && (
        <div className="grid gap-8">
          <div className="bg-slate-50/50 rounded-[2rem] p-8 border border-slate-100 flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-chart-line text-[8px]"></i>
                Mood Distribution
              </h4>
              <div className="flex flex-wrap gap-3">
                {moodStats.length > 0 ? moodStats.map(([mood, count]) => (
                  <div key={mood} className="bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-700">{mood}</span>
                    <span className="w-5 h-5 bg-sky-50 text-sky-600 text-[10px] flex items-center justify-center rounded-lg font-bold">{count}</span>
                  </div>
                )) : (
                  <p className="text-xs text-slate-300 italic">Mood data will appear as you write.</p>
                )}
              </div>
            </div>
            
            <div className="w-full md:w-72 h-px md:h-12 bg-slate-100 hidden md:block"></div>
            
            <div className="w-full md:w-80 relative">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 text-sm"></i>
              <input 
                type="text"
                placeholder="Search entries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-100 focus:border-sky-200 focus:ring-4 focus:ring-sky-50 transition-all outline-none text-sm font-medium text-slate-700 placeholder:text-slate-300 shadow-sm"
              />
            </div>
          </div>

          {filteredEntries.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-slate-200 mb-4">
                <i className="fa-solid fa-magnifying-glass text-4xl"></i>
              </div>
              <p className="text-slate-400 font-medium italic">No entries found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2">
              {filteredEntries.map((entry) => (
                <div 
                  key={entry.id} 
                  className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 hover:border-sky-100 transition-all hover:shadow-2xl hover:shadow-sky-100/30 flex flex-col h-full relative overflow-hidden"
                >
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-300">
                      {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    {entry.mood && (
                      <span className="px-4 py-1.5 bg-sky-50 text-[#0ea5e9] rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm shadow-sky-100/50">
                        {entry.mood}
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-[#0ea5e9] transition-colors line-clamp-1 leading-tight tracking-tight">
                    {entry.title || "Untitled Entry"}
                  </h3>
                  <p className="text-slate-500 text-base line-clamp-4 mb-10 flex-grow leading-relaxed font-medium opacity-80">
                    {entry.content}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <button 
                      onClick={() => onEdit(entry)}
                      className="text-sm font-bold text-slate-400 hover:text-slate-900 transition-all flex items-center gap-2.5"
                    >
                      <i className="fa-regular fa-pen-to-square text-xs"></i>
                      View & Edit
                    </button>
                    <button 
                      onClick={() => onDelete(entry.id)}
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-200 hover:text-red-500 hover:bg-red-50 transition-all"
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
      )}

      {entries.length === 0 && (
        <div className="bg-slate-50/30 border-2 border-dashed border-slate-100 rounded-[3rem] p-20 text-center">
          <div className="w-24 h-24 bg-white rounded-3xl shadow-xl shadow-slate-200/50 flex items-center justify-center mx-auto mb-8 text-slate-200">
            <i className="fa-solid fa-book-open text-4xl"></i>
          </div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight serif">An empty page...</h3>
          <p className="text-slate-400 mt-4 font-medium max-w-sm mx-auto text-lg leading-relaxed">
            Your journey is waiting to be written. How was your day?
          </p>
          <button 
            onClick={onCreate}
            className="mt-10 bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-2xl transition-all font-bold shadow-xl shadow-slate-200 inline-flex items-center gap-3"
          >
            Create your first entry
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default JournalList;
