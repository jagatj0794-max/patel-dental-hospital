/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { supabase } from './supabase';
import { TechnologyItem } from '../types';

export function getAltTextFromUrl(url: string): string {
  if (!url) return '';
  const hashIdx = url.indexOf('#alt_text=');
  if (hashIdx !== -1) {
    try {
      return decodeURIComponent(url.slice(hashIdx + '#alt_text='.length));
    } catch (e) {
      return '';
    }
  }
  return '';
}

export function cleanUrlOfAltText(url: string): string {
  if (!url) return '';
  const hashIdx = url.indexOf('#alt_text=');
  if (hashIdx !== -1) {
    return url.slice(0, hashIdx);
  }
  return url;
}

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

export const technologyService = {
  lastError: null as string | null,

  /**
   * Fetches all technology items directly from public.technology table sorted by display_order ASC.
   * Supabase is the single source of truth.
   */
  getTechnology: async (): Promise<TechnologyItem[]> => {
    try {
      console.log('[Technology] Fetch Started');
      technologyService.lastError = null;
      const { data, error } = await supabase.client
        .from('technology')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('[Technology] Fetch Error', error);
        console.warn('Error fetching technology from public.technology table:', error);
        technologyService.lastError = error.message;
        return [];
      }

      if (!data || data.length === 0) {
        console.log('[Technology] Fetch Result: 0 records returned from Supabase public.technology table.');
        return [];
      }

      console.log('[Technology] Fetch Result: ' + data.length + ' records returned.');
      console.log('[Fetch Success] Successfully fetched technology from public.technology');
      console.log('[Records Returned] Records returned from Supabase public.technology:', data);

      const mapped = data.map((row: any) => ({
        id: row.id,
        title: row.title || '',
        short_description: row.short_description || row.shortDesc || '',
        description: row.description || '',
        image_url: cleanUrlOfAltText(row.image_url || ''),
        alt_text: row.alt_text || getAltTextFromUrl(row.image_url || ''),
        display_order: Number(row.display_order) || 0,
        is_active: row.is_active !== false,
        created_at: row.created_at,
        updated_at: row.updated_at
      }));

      return mapped;
    } catch (e: any) {
      console.error('[Technology] Fetch Error', e);
      console.warn('Exception in getTechnology:', e);
      technologyService.lastError = e?.message || String(e);
      return [];
    }
  },

  /**
   * Saves or updates a single technology item in public.technology table.
   */
  saveTechnologyItem: async (item: TechnologyItem): Promise<boolean> => {
    try {
      technologyService.lastError = null;
      const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id);
      const itemId = isValidUUID ? item.id : generateUUID();
      const shortDesc = item.short_description || item.shortDesc || '';
      const fullDesc = item.description || '';
      
      const cleanUrl = cleanUrlOfAltText(item.image_url || '');
      const row: any = {
        id: itemId,
        title: item.title || '',
        short_description: shortDesc,
        description: fullDesc,
        image_url: cleanUrl,
        alt_text: item.alt_text || '',
        display_order: item.display_order || 0,
        is_active: item.is_active !== false,
        created_at: item.created_at || new Date().toISOString()
      };

      // Check if item already exists
      const { data: existing, error: checkErr } = await supabase.client
        .from('technology')
        .select('id')
        .eq('id', itemId)
        .maybeSingle();

      if (checkErr) {
        console.error('Error checking if technology item exists:', checkErr);
        technologyService.lastError = checkErr.message;
        return false;
      }

      if (existing) {
        let { data, error } = await supabase.client
          .from('technology')
          .update(row)
          .eq('id', itemId)
          .select();

        // Fallback if short_description column is not in DB table schema
        if (error && error.message && error.message.includes('short_description')) {
          console.warn('short_description column not present, falling back to description field...');
          delete row.short_description;
          row.description = shortDesc ? `${shortDesc}\n\n${fullDesc}`.trim() : fullDesc;
          const res = await supabase.client
            .from('technology')
            .update(row)
            .eq('id', itemId)
            .select();
          error = res.error;
          data = res.data;
        }

        if (error) {
          console.error('Error updating technology in public.technology:', error);
          technologyService.lastError = error.message;
          return false;
        }

        console.log('[Update Success] Successfully updated technology item in public.technology:', data);
      } else {
        let { data, error } = await supabase.client
          .from('technology')
          .insert(row)
          .select();

        // Fallback if short_description column is not in DB table schema
        if (error && error.message && error.message.includes('short_description')) {
          console.warn('short_description column not present, falling back to description field...');
          delete row.short_description;
          row.description = shortDesc ? `${shortDesc}\n\n${fullDesc}`.trim() : fullDesc;
          const res = await supabase.client
            .from('technology')
            .insert(row)
            .select();
          error = res.error;
          data = res.data;
        }

        if (error) {
          console.error('Error inserting technology into public.technology:', error);
          technologyService.lastError = error.message;
          return false;
        }

        console.log('[Insert Success] Successfully inserted technology item into public.technology:', data);
      }

      return true;
    } catch (e: any) {
      console.error('Exception in saveTechnologyItem:', e);
      technologyService.lastError = e?.message || String(e);
      return false;
    }
  },

  /**
   * Deletes a technology record from public.technology table.
   */
  deleteTechnologyItem: async (id: string): Promise<boolean> => {
    try {
      technologyService.lastError = null;
      const { error } = await supabase.client
        .from('technology')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting technology from public.technology table:', error);
        technologyService.lastError = error.message;
        return false;
      }

      console.log('[Delete Success] Successfully deleted technology item from public.technology:', id);
      return true;
    } catch (e: any) {
      console.error('Exception in deleteTechnologyItem:', e);
      technologyService.lastError = e?.message || String(e);
      return false;
    }
  },

  /**
   * Saves the entire list of technology to public.technology.
   * Removes records no longer present in the list, and upserts current ones.
   */
  saveTechnologyList: async (items: TechnologyItem[]): Promise<boolean> => {
    try {
      technologyService.lastError = null;

      console.log("[Technology] Database insert/update starting with items:", items);

      // 1. Fetch current IDs in database
      const { data: existingData, error: fetchErr } = await supabase.client
        .from('technology')
        .select('id');

      if (fetchErr) {
        console.error('[Technology] Save Error / Supabase Error:', fetchErr);
        technologyService.lastError = fetchErr.message;
        return false;
      }

      if (existingData) {
        const currentIds = new Set(items.map(a => a.id));
        const idsToDelete = existingData
          .map((row: any) => row.id)
          .filter((id: string) => !currentIds.has(id));

        if (idsToDelete.length > 0) {
          const { error: deleteErr } = await supabase.client
            .from('technology')
            .delete()
            .in('id', idsToDelete);

          if (deleteErr) {
            console.error('[Technology] Save Error / Supabase Error:', deleteErr);
            technologyService.lastError = deleteErr.message;
            return false;
          }
        }
      }

      // 2. Map and Upsert
      const rowsToUpsert = items.map((item, index) => {
        const isValidUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.id);
        const itemId = isValidUUID ? item.id : generateUUID();
        const shortDesc = item.short_description || item.shortDesc || '';
        const fullDesc = item.description || '';
        const cleanUrl = cleanUrlOfAltText(item.image_url || '');
        return {
          id: itemId,
          title: item.title || '',
          short_description: shortDesc,
          description: fullDesc,
          image_url: cleanUrl,
          alt_text: item.alt_text || '',
          display_order: index,
          is_active: item.is_active !== false,
          created_at: item.created_at || new Date().toISOString()
        };
      });

      if (rowsToUpsert.length > 0) {
        let { error: upsertErr } = await supabase.client
          .from('technology')
          .upsert(rowsToUpsert);

        // Fallback if short_description column is missing in schema
        if (upsertErr && upsertErr.message && upsertErr.message.includes('short_description')) {
          console.warn('short_description column missing in DB, retrying upsert without short_description...');
          const fallbackRows = rowsToUpsert.map((r: any) => {
            const copy = { ...r };
            const sDesc = copy.short_description;
            delete copy.short_description;
            copy.description = sDesc ? `${sDesc}\n\n${copy.description}`.trim() : copy.description;
            return copy;
          });
          const res = await supabase.client
            .from('technology')
            .upsert(fallbackRows);
          upsertErr = res.error;
        }

        if (upsertErr) {
          console.error('[Technology] Save Error / Supabase Error:', upsertErr);
          technologyService.lastError = upsertErr.message;
          return false;
        }
      }

      console.log('[Technology] Database insert/update succeeded.');
      return true;
    } catch (e: any) {
      console.error('[Technology] Save Error:', e);
      technologyService.lastError = e?.message || String(e);
      return false;
    }
  }
};


export const DEFAULT_TECHNOLOGY: TechnologyItem[] = [
  {
    id: "7f8edb1a-3a19-4283-9f8c-d7dbb0356541",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1786468977021_l9siudlb.webp",
    title: "3D CBCT Scanner",
    short_description: "We see your exact bone volume and nerve position in 3D before implant surgery. No surprises during the procedure.",
    description: "We see your exact bone volume and nerve position in 3D before implant surgery. No surprises during the procedure.",
    display_order: 0,
    is_active: true,
    alt_text: "Digital CBCT 3D scanner for advanced dental imaging and diagnostics."
  },
  {
    id: "1670e875-07f3-488a-b7f1-37421867a0cf",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787662200878_a75mciue.webp",
    title: "Advanced Dental Treatment Chair",
    short_description: "Designed for comfortable, precise and efficient dental care, helping patients experience a smoother and more relaxed treatment.",
    description: "Designed for comfortable, precise and efficient dental care, helping patients experience a smoother and more relaxed treatment.",
    display_order: 1,
    is_active: true,
    alt_text: "Advanced dental treatment chair inside the modern operatory of Patel Dental Hospital, Rajkot."
  },
  {
    id: "bb81a4a8-804d-41d8-bff7-dcb19a08b124",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1786469110730_pr7myrf3.webp",
    title: "Advanced Implant Surgery System",
    short_description: "Precision-controlled implant surgery technology designed to support accurate, safe, and efficient dental implant procedures with improved control and reliability.",
    description: "Precision-controlled implant surgery technology designed to support accurate, safe, and efficient dental implant procedures with improved control and reliability.",
    display_order: 2,
    is_active: true,
    alt_text: "Advanced physiodispenser implant surgery system used for high-precision dental implant procedures."
  },
  {
    id: "22db6afa-ab5c-4ecb-b4d3-679dd0a57a14",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1786469192842_noo0os6h.webp",
    title: "Piezoelectric Surgical Unit",
    short_description: "Cuts bone without cutting nerves or soft tissue. Used when a wisdom tooth or implant site sits close to a nerve.",
    description: "Cuts bone without cutting nerves or soft tissue. Used when a wisdom tooth or implant site sits close to a nerve.",
    display_order: 3,
    is_active: true,
    alt_text: "Piezoelectric surgical unit for high-precision, minimally invasive bone surgery."
  },
  {
    id: "aa2f95f6-d445-4d80-9b66-f28756059bf9",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1786469249434_3bf572bp.webp",
    title: "Dental Laser Unit",
    short_description: "Gum treatment with less bleeding and faster healing.",
    description: "Gum treatment with less bleeding and faster healing.",
    display_order: 4,
    is_active: true,
    alt_text: "Dental Laser Unit used for state-of-the-art dental treatments at Patel Dental Hospital, Rajkot."
  },
  {
    id: "0ea9ddc6-e5d7-425f-ba5e-c8a5227dbcb4",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787317375351_er0vjw95.webp",
    title: "3D Intraoral Scanner",
    short_description: "Digital impressions. No gagging on impression putty.",
    description: "Digital impressions. No gagging on impression putty.",
    display_order: 5,
    is_active: true,
    alt_text: "Digital intraoral scanner used for 3D digital impressions and custom crown design."
  },
  {
    id: "35895d74-cdd4-4cbf-bec3-f590858d9077",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787317477249_z48mjk1y.webp",
    title: "Digital Ultrasonic Cleaner",
    short_description: "Advanced ultrasonic cleaning technology for thorough and effective cleaning of dental instruments and equipment.",
    description: "Advanced ultrasonic cleaning technology for thorough and effective cleaning of dental instruments and equipment.",
    display_order: 6,
    is_active: true,
    alt_text: "Digital Ultrasonic Cleaner used for state-of-the-art dental treatments at Patel Dental Hospital, Rajkot."
  },
  {
    id: "9bfff327-e051-4773-8b7f-1cac9d986d20",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787317527232_1jqvyl8h.webp",
    title: "Class B Autoclave MELAG",
    short_description: "Hospital-grade sterilisation of every instrument, tracked and validated.",
    description: "Hospital-grade sterilisation of every instrument, tracked and validated.",
    display_order: 7,
    is_active: true,
    alt_text: "Class B Autoclave MELAG used for state-of-the-art dental sterilization at Patel Dental Hospital, Rajkot."
  },
  {
    id: "89755b67-1327-49af-96c4-8daec1900494",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787317644248_anusuikm.webp",
    title: "Digital X-Ray / RVG",
    short_description: "Image on screen in seconds for faster diagnosis and treatment planning.",
    description: "Image on screen in seconds for faster diagnosis and treatment planning.",
    display_order: 8,
    is_active: true,
    alt_text: "Digital X-Ray / RVG used for state-of-the-art dental treatments at Patel Dental Hospital, Rajkot."
  },
  {
    id: "74cb3a9e-f3e7-43cc-92a2-88f10c0d7bfa",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787317735144_dpun17ky.webp",
    title: "Intraoral Camera",
    short_description: "Clear, close-up images of your teeth to help you understand your diagnosis and treatment.",
    description: "Clear, close-up images of your teeth to help you understand your diagnosis and treatment.",
    display_order: 9,
    is_active: true,
    alt_text: "Intraoral Camera used for state-of-the-art dental treatments at Patel Dental Hospital, Rajkot."
  },
  {
    id: "957ce6b9-b048-4a36-a39a-77c4ffa033bd",
    image_url: "https://wmgzhqtqmnddfjykaykm.supabase.co/storage/v1/object/public/media/f1b95c7d-29d3-403a-9f81-bd443a86e362/1787317781507_jfe9s0dr.webp",
    title: "Clinical Photography with DSLR Camera",
    short_description: "High-quality clinical photographs for accurate documentation, treatment planning, and tracking your smile transformation.",
    description: "High-quality clinical photographs for accurate documentation, treatment planning, and tracking your smile transformation.",
    display_order: 10,
    is_active: true,
    alt_text: "Clinical Photography with DSLR Camera used for state-of-the-art dental treatments at Patel Dental Hospital, Rajkot."
  }
];
