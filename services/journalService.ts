
import { supabase } from './supabase.ts';
import { JournalEntry } from '../types.ts';

export const journalService = {
  getEntries: async (userId: string): Promise<JournalEntry[]> => {
    const { data, error } = await supabase
      .from('entries')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false });

    if (error) throw error;
    
    return (data || []).map(item => ({
      id: item.id,
      userId: item.user_id,
      title: item.title,
      content: item.content,
      date: item.date,
      mood: item.mood,
      aiInsight: item.ai_insight,
      updatedAt: item.updated_at
    }));
  },

  saveEntry: async (entry: JournalEntry): Promise<void> => {
    const payload = {
      id: entry.id,
      user_id: entry.userId,
      title: entry.title,
      content: entry.content,
      date: entry.date,
      mood: entry.mood,
      ai_insight: entry.aiInsight,
      updated_at: entry.updatedAt
    };

    const { error } = await supabase
      .from('entries')
      .upsert(payload);

    if (error) throw error;
  },

  deleteEntry: async (entryId: string): Promise<void> => {
    const { error } = await supabase
      .from('entries')
      .delete()
      .eq('id', entryId);

    if (error) throw error;
  }
};
