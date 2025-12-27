
import React, { useState } from 'react';
import { JournalEntry, User } from '../types';
import { geminiService } from '../services/geminiService';

interface JournalEditorProps {
  user: User;
  entry?: JournalEntry;
  onSave: (entry: JournalEntry) => void;
  onCancel: () => void;
}

const MOODS = [
  { label: 'Happy', emoji: '😊' },
  { label: 'Calm', emoji: '😌' },
  { label: 'Neutral', emoji: '😐' },
  { label: 'Energetic', emoji: '⚡' },
  { label: 'Sad', emoji: '😔' },
];

const JournalEditor: React.FC<JournalEditorProps> = ({ user, entry, onSave, onCancel }) => {
  const [title, setTitle] = useState(entry?.title || '');
  const [content, setContent] = useState(entry?.content || '');
  const [selectedMood, setSelectedMood] = useState(entry?.mood || 'Neutral');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsight, setAiInsight] = useState(entry?.aiInsight || '');

  const dateStr = new Date(entry?.date || new Date()).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  const handleSave = () => {
    const finalEntry: JournalEntry = {
      id: entry?.id || crypto.randomUUID(),
      userId: user.id,
      title: title || 'Untitled',
      content,
      date: entry?.date || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      mood: selectedMood,
      aiInsight: aiInsight
    };
    onSave(finalEntry);
  };

  const runAiAnalysis = async () => {
    if (!content.trim()) return;
    setIsAnalyzing(true);
    const result = await geminiService.analyzeEntry(content);
    setAiInsight(result.reflection);
    setSelectedMood(result.mood);
    setIsAnalyzing(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white min-h-[80vh] animate-in fade-in duration-700">
      {/* Top Navigation / Controls */}
      <div className="flex items-center justify-between py-6 mb-8 border-b border-slate-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onCancel}
            className="group flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-all font-medium text-sm"
          >
            <i className="fa-solid fa-chevron-left text-xs group-hover:-translate-x-1 transition-transform"></i>
            Back
          </button>
          <div className="h-4 w-px bg-slate-100"></div>
          <span className="text-slate-400 text-sm font-medium tracking-tight">
            {dateStr}
          </span>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={!content.trim()}
          className="bg-slate-900 hover:bg-black text-white px-8 py-2.5 rounded-full transition-all text-sm font-bold shadow-sm disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Save
        </button>
      </div>

      <div className="space-y-10">
        {/* Minimal Mood Selector */}
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-[10px] uppercase tracking-widest text-slate-300 font-bold mr-2">Feeling</span>
          {MOODS.map((mood) => (
            <button
              key={mood.label}
              onClick={() => setSelectedMood(mood.label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                selectedMood === mood.label 
                ? 'bg-slate-900 text-white scale-105 shadow-md shadow-slate-200' 
                : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
              }`}
            >
              <span className="text-sm">{mood.emoji}</span>
              <span>{mood.label}</span>
            </button>
          ))}
        </div>

        {/* Writing Canvas */}
        <div className="space-y-6">
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title your day..."
            className="w-full text-4xl font-semibold text-slate-900 placeholder:text-slate-100 focus:outline-none tracking-tight border-none p-0 bg-transparent"
          />
          
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your thoughts here..."
            className="w-full min-h-[500px] text-xl text-slate-700 leading-loose placeholder:text-slate-100 focus:outline-none resize-none border-none p-0 bg-transparent"
          />
        </div>

        {/* Floating AI Insight Card - Clean & Minimal */}
        <div className="mt-12 py-12 border-t border-slate-50 group">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                <i className="fa-solid fa-wand-magic-sparkles text-xs"></i>
              </div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Zen Reflection</h4>
            </div>
            <button 
              onClick={runAiAnalysis}
              disabled={isAnalyzing || !content.trim()}
              className="text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-wider"
            >
              {isAnalyzing ? (
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-circle-notch animate-spin"></i>
                  Reflecting...
                </span>
              ) : 'Get Insight'}
            </button>
          </div>
          
          {aiInsight ? (
            <div className="relative">
              <div className="absolute -left-6 top-0 bottom-0 w-1 bg-slate-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p className="text-slate-500 text-lg font-medium leading-relaxed italic">
                {aiInsight}
              </p>
            </div>
          ) : (
            <p className="text-slate-200 text-sm font-medium">
              Tap insight to let AI guide your reflection.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default JournalEditor;
