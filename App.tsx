
import React, { useState, useEffect, useCallback } from 'react';
import { User, JournalEntry } from './types.ts';
import { supabase } from './services/supabase.ts';
import { journalService } from './services/journalService.ts';
import Layout from './components/Layout.tsx';
import Auth from './components/Auth.tsx';
import JournalList from './components/JournalList.tsx';
import JournalEditor from './components/JournalEditor.tsx';
import Toast, { ToastMessage } from './components/Toast.tsx';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [view, setView] = useState<'list' | 'editor'>('list');
  const [editingEntry, setEditingEntry] = useState<JournalEntry | undefined>(undefined);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((type: 'success' | 'error' | 'info', text: string) => {
    const id = crypto.randomUUID();
    setToasts(prev => [...prev, { id, type, text }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        handleSession(session);
      } catch (e) {
        console.error("Session check failed", e);
      } finally {
        setIsInitializing(false);
      }
    };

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
      addToast('error', 'Failed to sync journal entries.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    addToast('info', 'Logged out successfully.');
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
      addToast('success', 'Entry saved beautifully.');
    } catch (error) {
      addToast('error', 'Something went wrong saving your thoughts.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEntry = async (id: string) => {
    const confirmed = confirm("Are you sure you want to delete this memory? This cannot be undone.");
    if (!confirmed) return;

    try {
      setIsLoading(true);
      await journalService.deleteEntry(id);
      if (currentUser) await loadEntries(currentUser.id);
      addToast('info', 'Memory deleted.');
    } catch (error) {
      addToast('error', 'Could not delete entry.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 bg-[#0ea5e9] rounded-[1.5rem] flex items-center justify-center text-white text-3xl font-bold animate-pulse shadow-2xl shadow-sky-100">
            M
          </div>
          <p className="text-slate-400 text-sm font-bold tracking-[0.2em] uppercase">Mindful Journal</p>
        </div>
      </div>
    );
  }

  return (
    <Layout user={currentUser} onLogout={handleLogout}>
      {!currentUser ? (
        <Auth onAuthSuccess={() => addToast('success', 'Welcome back!')} />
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
        <div className="fixed bottom-8 right-8 bg-slate-900 text-white shadow-2xl px-5 py-2.5 rounded-full flex items-center gap-3 text-xs font-bold animate-in fade-in slide-in-from-bottom-2 z-50">
          <i className="fa-solid fa-circle-notch animate-spin text-sky-400"></i>
          <span>Synchronizing...</span>
        </div>
      )}

      <Toast messages={toasts} onRemove={removeToast} />
    </Layout>
  );
};

export default App;
