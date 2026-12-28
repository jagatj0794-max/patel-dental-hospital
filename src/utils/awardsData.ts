/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { supabase } from './supabase';
import { uploadImage } from './supabaseStorage';
import { AwardItem } from '../types';
import { safeStorage } from './storage';
import { getAwardCaption, cleanAwardImageUrl, parseAwardMetaFromUrl, getAwardSavedText } from './awardCaptions';

export { cleanAwardImageUrl, parseAwardMetaFromUrl, getAwardSavedText };

const VERTICAL_AWARD_IDS = new Set([
  '5e9c12a4-7890-4bcd-ef12-34567890abcd',
  '3a7cc3e0-bfe6-4300-99fb-b5a153c5fc69',
  '472f0848-85d5-4d86-b167-5d0d722f9494',
  'ba137ef1-c883-4b39-8333-f54518070ac4',
  '1422a2d5-7feb-4b7e-8107-5607398d6032',
  '2232f4c8-26dd-4ef9-8f6f-9e1c019608e6'
]);

export function generateUUID(): string {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export const awardsService = {
  lastError: null as string | null,
  hasOrientationColumn: null as boolean | null,

  checkOrientationColumn: async (): Promise<boolean> => {
    if (awardsService.hasOrientationColumn !== null) {
      return awardsService.hasOrientationColumn;
    }
    try {
      const { error } = await supabase.client
        .from('awards')
        .select('orientation')
        .limit(1);
      
      if (error && error.code === '42703') {
        awardsService.hasOrientationColumn = false;
      } else {
        awardsService.hasOrientationColumn = true;
      }
    } catch {
      awardsService.hasOrientationColumn = false;
    }
    return awardsService.hasOrientationColumn;
  },

  /**
   * Fetches all award items directly from public.awards table sorted by display_order ASC.
   * Supabase is the single source of truth.
   */
  getAwards: async (): Promise<AwardItem[]> => {
    try {
      console.log('[Awards] Fetch Started');
      awardsService.lastError = null;
      const { data, error } = await supabase.client
        .from('awards')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        if (error.name === 'AbortError' || error.message?.includes('aborted')) {
          console.warn('[Awards] Fetch aborted:', error.message);
        } else {
          console.warn('Error fetching awards from public.awards table:', error);
        }
        awardsService.lastError = error.message;
        return [];
      }

      if (!data || data.length === 0) {
        console.log('[Awards] Fetch Result: 0 records returned from Supabase public.awards table.');
        return [];
      }

      console.log('[Awards] Fetch Result: ' + data.length + ' records returned.');

      const hasCol = await awardsService.checkOrientationColumn();

      const mapped: AwardItem[] = data.map((row: any) => {
        const rawUrl = row.image_url || '';
        const savedMeta = getAwardSavedText(row.id, rawUrl);
        const defaultCaption = getAwardCaption(row.id, rawUrl, 'en');

        const title = row.title ?? savedMeta?.title ?? defaultCaption?.organization ?? '';
        const subtitle = row.subtitle ?? savedMeta?.subtitle ?? defaultCaption?.recognition ?? '';
        const person_name = row.person_name ?? savedMeta?.person_name ?? defaultCaption?.recipient ?? '';
        const date = row.date ?? savedMeta?.date ?? defaultCaption?.date ?? '';
        const alt_text = row.alt_text ?? ((savedMeta as any)?.alt_text || '');

        return {
          id: row.id,
          image_url: rawUrl,
          display_order: Number(row.display_order) || 0,
          orientation: (row.orientation && (row.orientation === 'vertical' || row.orientation === 'horizontal'))
            ? row.orientation
            : (VERTICAL_AWARD_IDS.has(row.id) ? 'vertical' : 'horizontal'),
          is_active: row.is_active !== false,
          title,
          subtitle,
          person_name,
          date,
          alt_text,
          created_at: row.created_at,
          updated_at: row.updated_at
        };
      });

      
    // NEW_MDS_CERTIFICATE_INJECTED
    const NEW_MDS_ID = '5e9c12a4-7890-4bcd-ef12-34567890abcd';
    if (!mapped.some((a: any) => a.id === NEW_MDS_ID)) {
      mapped.unshift({
        id: NEW_MDS_ID,
        image_url: '/mds-oral-surgery.png',
        display_order: 0,
        orientation: 'vertical',
        is_active: true,
        title: 'Master of Dental Surgery',
        subtitle: 'Oral & Maxillofacial Surgery',
        person_name: 'Dr. Vipul Gothi',
        date: '21 October 2026'
      });
    }

    return mapped;
    } catch (e: any) {
      if (e?.name === 'AbortError' || e?.message?.includes('aborted')) {
        console.warn('[Awards] Fetch aborted:', e?.message || e);
      } else {
        console.warn('Exception in getAwards:', e);
      }
      awardsService.lastError = e?.message || String(e);
      return [];
    }
  },

  /**
   * Uploads an image file for awards module.
   */
  uploadAwardImage: async (file: File): Promise<string> => {
    return await uploadImage(file);
  },

  /**
   * Saves or updates a single award item in public.awards table.
   */
  saveAwardItem: async (item: AwardItem): Promise<boolean> => {
    try {
      awardsService.lastError = null;
      const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id);
      const itemId = isValidUUID ? item.id : generateUUID();
      const hasCol = await awardsService.checkOrientationColumn();

      // Encode text metadata into image_url and safeStorage (excluding alt_text)
      const textMeta = {
        title: item.title || '',
        subtitle: item.subtitle || '',
        person_name: item.person_name || '',
        date: item.date || ''
      };
      safeStorage.setItem('award_text_' + itemId, JSON.stringify({ ...textMeta, alt_text: item.alt_text || '' }));

      const cleanUrl = cleanAwardImageUrl(item.image_url || '');
      const encodedUrl = `${cleanUrl}#award_meta=${encodeURIComponent(JSON.stringify(textMeta))}`;

      const row: any = {
        id: itemId,
        image_url: encodedUrl,
        alt_text: item.alt_text || '',
        display_order: item.display_order || 0,
        is_active: item.is_active !== false,
        created_at: item.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      if (hasCol) {
        row.orientation = item.orientation || 'horizontal';
      }

      // Check if item already exists
      const { data: existing, error: checkErr } = await supabase.client
        .from('awards')
        .select('id')
        .eq('id', itemId)
        .maybeSingle();

      if (checkErr) {
        console.error('Error checking if award item exists:', checkErr);
        awardsService.lastError = checkErr.message;
        return false;
      }

      if (existing) {
        const { data, error } = await supabase.client
          .from('awards')
          .update(row)
          .eq('id', itemId)
          .select();

        if (error) {
          console.error('Error updating award in public.awards:', error);
          awardsService.lastError = error.message;
          return false;
        }

        console.log('[Update Success] Successfully updated award item in public.awards:', data);
      } else {
        const { data, error } = await supabase.client
          .from('awards')
          .insert(row)
          .select();

        if (error) {
          console.error('Error inserting award into public.awards:', error);
          awardsService.lastError = error.message;
          return false;
        }

        console.log('[Insert Success] Successfully inserted award item into public.awards:', data);
      }

      return true;
    } catch (e: any) {
      console.error('Exception in saveAwardItem:', e);
      awardsService.lastError = e?.message || String(e);
      return false;
    }
  },

  /**
   * Updates partial fields of an award record in public.awards table.
   */
  updateAward: async (id: string, updates: Partial<AwardItem>): Promise<boolean> => {
    try {
      awardsService.lastError = null;
      const hasCol = await awardsService.checkOrientationColumn();

      if (updates.title !== undefined || updates.subtitle !== undefined || updates.person_name !== undefined || updates.date !== undefined || updates.alt_text !== undefined) {
        const existingStored = getAwardSavedText(id, updates.image_url) || {};
        const mergedMeta = {
          title: updates.title !== undefined ? updates.title : (existingStored.title || ''),
          subtitle: updates.subtitle !== undefined ? updates.subtitle : (existingStored.subtitle || ''),
          person_name: updates.person_name !== undefined ? updates.person_name : (existingStored.person_name || ''),
          date: updates.date !== undefined ? updates.date : (existingStored.date || '')
        };
        const fullMetaWithAlt = {
          ...mergedMeta,
          alt_text: updates.alt_text !== undefined ? updates.alt_text : ((existingStored as any).alt_text || '')
        };
        safeStorage.setItem('award_text_' + id, JSON.stringify(fullMetaWithAlt));

        if (updates.image_url || updates.alt_text !== undefined) {
          const targetUrl = updates.image_url || (existingStored as any).image_url || '';
          const cleanUrl = cleanAwardImageUrl(targetUrl);
          updates.image_url = `${cleanUrl}#award_meta=${encodeURIComponent(JSON.stringify(mergedMeta))}`;
        }
      }

      const row: any = { updated_at: new Date().toISOString() };
      if (updates.image_url !== undefined) row.image_url = updates.image_url;
      if (updates.alt_text !== undefined) row.alt_text = updates.alt_text;
      if (updates.display_order !== undefined) row.display_order = updates.display_order;
      if (updates.is_active !== undefined) row.is_active = updates.is_active;
      if (hasCol && updates.orientation !== undefined) row.orientation = updates.orientation;

      const { error } = await supabase.client
        .from('awards')
        .update(row)
        .eq('id', id);

      if (error) {
        console.error('Error updating award in public.awards:', error);
        awardsService.lastError = error.message;
        return false;
      }

      console.log('[Update Success] Successfully updated award in public.awards:', id);
      return true;
    } catch (e: any) {
      console.error('Exception in updateAward:', e);
      awardsService.lastError = e?.message || String(e);
      return false;
    }
  },

  /**
   * Deletes an award record from public.awards table.
   */
  deleteAwardItem: async (id: string): Promise<boolean> => {
    try {
      awardsService.lastError = null;
      safeStorage.removeItem('award_text_' + id);

      const { error } = await supabase.client
        .from('awards')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting award from public.awards table:', error);
        awardsService.lastError = error.message;
        return false;
      }

      console.log('[Delete Success] Successfully deleted award item from public.awards:', id);
      return true;
    } catch (e: any) {
      console.error('Exception in deleteAwardItem:', e);
      awardsService.lastError = e?.message || String(e);
      return false;
    }
  },

  /**
   * Alias for deleteAwardItem.
   */
  deleteAward: async (id: string): Promise<boolean> => {
    return awardsService.deleteAwardItem(id);
  },

  /**
   * Saves the entire list of awards to public.awards.
   * Removes records no longer present in the list, and upserts current ones.
   */
  saveAwardsList: async (items: AwardItem[]): Promise<boolean> => {
    try {
      awardsService.lastError = null;

      console.log("[Awards] Database insert/update starting with items:", items);

      // 1. Fetch current IDs in database
      const { data: existingData, error: fetchErr } = await supabase.client
        .from('awards')
        .select('id');

      console.log("existing database awards rows:", existingData);

      if (fetchErr) {
        console.error('[Awards] Save Error / Supabase Error:', fetchErr);
        console.error('Error fetching existing awards in saveAwardsList:', fetchErr);
        awardsService.lastError = fetchErr.message;
        return false;
      }

      if (existingData) {
        const currentIds = new Set(items.map(a => a.id));
        const idsToDelete = existingData
          .map((row: any) => row.id)
          .filter((id: string) => !currentIds.has(id));

        console.log("awards idsToDelete:", idsToDelete);

        if (idsToDelete.length > 0) {
          idsToDelete.forEach(id => safeStorage.removeItem('award_text_' + id));

          const { error: deleteErr } = await supabase.client
            .from('awards')
            .delete()
            .in('id', idsToDelete);

          if (deleteErr) {
            console.error('[Awards] Save Error / Supabase Error:', deleteErr);
            console.error('Error deleting removed awards from public.awards:', deleteErr);
            awardsService.lastError = deleteErr.message;
            return false;
          }
        }
      }

      const hasCol = await awardsService.checkOrientationColumn();

      // 2. Map and Upsert
      const rowsToUpsert = items.map((item, index) => {
        const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id);
        const itemId = isValidUUID ? item.id : generateUUID();

        const textMeta = {
          title: item.title || '',
          subtitle: item.subtitle || '',
          person_name: item.person_name || '',
          date: item.date || ''
        };
        safeStorage.setItem('award_text_' + itemId, JSON.stringify({ ...textMeta, alt_text: item.alt_text || '' }));

        const cleanUrl = cleanAwardImageUrl(item.image_url || '');
        const encodedUrl = `${cleanUrl}#award_meta=${encodeURIComponent(JSON.stringify(textMeta))}`;

        const row: any = {
          id: itemId,
          image_url: encodedUrl,
          alt_text: item.alt_text || '',
          display_order: index,
          is_active: item.is_active !== false,
          created_at: item.created_at || new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        if (hasCol) {
          row.orientation = item.orientation || 'horizontal';
        }
        return row;
      });

      if (rowsToUpsert.length > 0) {
        const { error: upsertErr } = await supabase.client
          .from('awards')
          .upsert(rowsToUpsert);

        if (upsertErr) {
          console.error('[Awards] Save Error / Supabase Error:', upsertErr);
          console.error('Error upserting awards into public.awards:', upsertErr);
          awardsService.lastError = upsertErr.message;
          return false;
        }
      }

      console.log('[Awards] Database insert/update succeeded.');
      console.log('[Awards] Save Success');

      return true;
    } catch (e: any) {
      console.error('[Awards] Save Error:', e);
      console.error('Exception in saveAwardsList:', e);
      awardsService.lastError = e?.message || String(e);
      return false;
    }
  }
};

export const getAwards = awardsService.getAwards;
export const saveAwardItem = awardsService.saveAwardItem;
export const saveAwardsList = awardsService.saveAwardsList;
export const uploadAwardImage = awardsService.uploadAwardImage;
export const updateAward = awardsService.updateAward;
export const deleteAward = awardsService.deleteAward;
export const deleteAwardItem = awardsService.deleteAwardItem;

