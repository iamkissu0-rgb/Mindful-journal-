
import React, { useState, useEffect } from 'react';
import { User, JournalEntry } from './types';
import { supabase } from './services/supabase';
import { journalService } from './services/journalService';
import Layout from './components/Layout';
import Auth from './components/Auth';
import JournalList from './components/JournalList';
import JournalEditor from './components/JournalEditor';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [view, setView] = useState<'list' | 'editor'>('list');
  const [editingEntry, setEditingEntry] = useState<JournalEntry | undefined>(undefined);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initial session check
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      handleSession(session);
      setIsInitializing(false);
    };

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      handleSession(session);
    });

    checkSession();
    return () => subscription.unsubscribe();
  }, []);

  const handleSession = (session: any) => {
    if (session?.user) {
      const user: User = {
        id: session.user.id,
        email: session.user.email || '',
        name: session.user.user_metadata?.name || 'Journaler'
      };
      setCurrentUser(user);
      loadEntries(user.id);
    } else {
      setCurrentUser(null);
      setEntries([]);
      setView('list');
    }
  };

  const loadEntries = async (userId: string) => {
    setIsLoading(true);
    try {
      const data = await journalService.getEntries(userId);
      setEntries(data);
    } catch (error) {
      console.error('Error fetching entries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleCreateNew = () => {
    setEditingEntry(undefined);
    setView('editor');
  };

  const handleEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setView('editor');
  };

  const handleSaveEntry = async (entry: JournalEntry) => {
    setIsLoading(true);
    try {
      await journalService.saveEntry(entry);
      if (currentUser) await loadEntries(currentUser.id);
      setView('list');
    } catch (error) {
      alert('Failed to save entry. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEntry = async (id: string) => {
    try {
      await journalService.deleteEntry(id);
      if (currentUser) await loadEntries(currentUser.id);
    } catch (error) {
      alert('Failed to delete entry.');
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 bg-[#0ea5e9] rounded-lg flex items-center justify-center text-white text-xl font-bold animate-pulse">
            M
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-tight">Syncing your journal...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout user={currentUser} onLogout={handleLogout}>
      {!currentUser ? (
        <Auth onAuthSuccess={() => {}} />
      ) : view === 'list' ? (
        <JournalList 
          entries={entries} 
          onEdit={handleEdit} 
          onDelete={handleDeleteEntry}
          onCreate={handleCreateNew}
        />
      ) : (
        <JournalEditor 
          user={currentUser}
          entry={editingEntry}
          onSave={handleSaveEntry}
          onCancel={() => setView('list')}
        />
      )}
      {isLoading && (
        <div className="fixed bottom-8 right-8 bg-white/80 backdrop-blur shadow-lg border border-slate-100 px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold text-slate-500 animate-in fade-in slide-in-from-bottom-2">
          <i className="fa-solid fa-circle-notch animate-spin text-indigo-500"></i>
          Updating...
        </div>
      )}
    </Layout>
  );
};

export default App;
