import { config } from "./config";
import type { Announcement } from "../types";

type Envelope<T> = { success: boolean; data: T };

// ---------- Logos (admin panel se manage hote hain) ----------
export type LogoImage = { url: string; publicId: string; width?: number; height?: number; alt?: string };

export type ActiveLogos = {
  occasion: { id: string; name: string; startDate: string; endDate: string } | null;
  light: LogoImage | null;
  dark: LogoImage | null;
  iconLight: LogoImage | null;
  iconDark: LogoImage | null;
  source: Record<"light" | "dark" | "iconLight" | "iconDark", "occasion" | "default" | null>;
};

// revalidate = seconds after which Next.js fetches fresh data (optional)
export async function apiGet<T = any>(path: string, revalidate?: number): Promise<T | null> {
  const url = `${config.apiUrl}${path}`;
  try {
    const res = await fetch(url, revalidate === undefined ? undefined : { next: { revalidate } });
    if (!res.ok) {
      console.warn(`apiGet ${res.status}: ${url}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`apiGet failed: ${url}`, err);
    return null; // backend band ho to bhi site crash na ho
  }
}

// { success, data } me se sirf data
export async function apiData<T>(path: string, revalidate?: number): Promise<T | null> {
  const json = await apiGet<Envelope<T>>(path, revalidate);
  return json?.data ?? null;
}

export async function apiPost<T = any>(path: string, body: unknown): Promise<{ ok: boolean; data: T | null }> {
  try {
    const res = await fetch(`${config.apiUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => null);
    return { ok: res.ok, data };
  } catch {
    return { ok: false, data: null };
  }
}

export const getAnnouncement = () => apiData<Announcement>("/public/announcement", 60);

// Abhi chal rahe logos: occasion chal raha ho to wo, warna default.
// Public route hai (login nahi chahiye). Agar backend mein ise /public ke andar mount karo to
// path "/public/logos/active" kar dena.
export const getActiveLogos = () => apiData<ActiveLogos>("/logos/active", 60);