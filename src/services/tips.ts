import { CREATOR_CONFIG } from '../config';

export interface TipEntry {
  id: string;
  name: string;
  msg: string;
  amount: number;
  trx: string;
  createdAt: string;
  source: 'supabase' | 'local';
  approved: boolean;
}

const LOCAL_STORAGE_KEY = 'majnu_cha_local_tips_v1';

export function isSupabaseConfigured(): boolean {
  return Boolean(CREATOR_CONFIG.supabaseUrl.trim() && CREATOR_CONFIG.supabaseKey.trim());
}

function getLocalTips(): TipEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is TipEntry =>
        Boolean(item) && typeof item.amount === 'number' && typeof item.trx === 'string',
    );
  } catch {
    return [];
  }
}

function saveLocalTips(entries: TipEntry[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries.slice(0, 50)));
  } catch {
    // Ignore storage quota failures
  }
}

export async function fetchSupporters(): Promise<{
  entries: TipEntry[];
  error: boolean;
  mode: 'supabase' | 'local';
}> {
  if (!isSupabaseConfigured()) {
    return {
      entries: getLocalTips(),
      error: false,
      mode: 'local',
    };
  }

  try {
    const endpoint = `${CREATOR_CONFIG.supabaseUrl.replace(/\/$/, '')}/rest/v1/tips?select=id,name,msg,amount,created_at&approved=eq.true&order=created_at.desc&limit=50`;
    const response = await fetch(endpoint, {
      headers: {
        apikey: CREATOR_CONFIG.supabaseKey,
      },
    });
    if (!response.ok) {
      throw new Error('Failed to load supporters');
    }
    const rows = (await response.json()) as Array<{
      id?: string | number;
      name?: string;
      msg?: string;
      amount: number;
      created_at?: string;
    }>;

    const entries: TipEntry[] = rows.map((row, index) => ({
      id: String(row.id ?? `remote-${index}`),
      name: row.name?.trim() || '',
      msg: row.msg?.trim() || '',
      amount: Number(row.amount) || 0,
      trx: '',
      createdAt: row.created_at || new Date().toISOString(),
      source: 'supabase',
      approved: true,
    }));

    return { entries, error: false, mode: 'supabase' };
  } catch {
    return { entries: getLocalTips(), error: true, mode: 'supabase' };
  }
}

export interface SubmitTipResult {
  ok: boolean;
  status: 'saved_remote' | 'saved_local' | 'duplicate' | 'network_error';
  message: string;
  entry?: TipEntry;
}

export async function submitTip(input: {
  name: string;
  msg: string;
  amount: number;
  trx: string;
}): Promise<SubmitTipResult> {
  const cleanTrx = input.trx.trim().toUpperCase();
  const cleanName = input.name.trim().slice(0, 40);
  const cleanMsg = input.msg.trim().slice(0, 200);
  const cleanAmount = Math.round(input.amount);

  if (isSupabaseConfigured()) {
    try {
      const endpoint = `${CREATOR_CONFIG.supabaseUrl.replace(/\/$/, '')}/rest/v1/tips`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          apikey: CREATOR_CONFIG.supabaseKey,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name: cleanName,
          msg: cleanMsg,
          amount: cleanAmount,
          trx: cleanTrx,
        }),
      });

      if (response.ok) {
        return {
          ok: true,
          status: 'saved_remote',
          message: 'ধন্যবাদ! যাচাই হলে আপনার নাম সবার তালিকায় দেখা যাবে।',
        };
      }

      if (response.status === 409) {
        return {
          ok: false,
          status: 'duplicate',
          message: 'এই TrxID আগেই জমা দেওয়া হয়েছে।',
        };
      }

      return {
        ok: false,
        status: 'network_error',
        message: 'পাঠানো যায়নি, অনুগ্রহ করে আবার চেষ্টা করুন।',
      };
    } catch {
      return {
        ok: false,
        status: 'network_error',
        message: 'ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
      };
    }
  }

  const existing = getLocalTips();
  if (existing.some((item) => item.trx === cleanTrx)) {
    return {
      ok: false,
      status: 'duplicate',
      message: 'এই TrxID এই ব্রাউজারে আগেই জমা হয়েছে।',
    };
  }

  const entry: TipEntry = {
    id: `local-${Date.now()}`,
    name: cleanName,
    msg: cleanMsg,
    amount: cleanAmount,
    trx: cleanTrx,
    createdAt: new Date().toISOString(),
    source: 'local',
    approved: false,
  };

  saveLocalTips([entry, ...existing]);

  return {
    ok: true,
    status: 'saved_local',
    message: 'ধন্যবাদ! আপনার তথ্য এই ডিভাইসে সংরক্ষিত হয়েছে। যাচাইয়ের জন্য চাইলে WhatsApp বা কমেন্টেও TrxID জানাতে পারেন।',
    entry,
  };
}
