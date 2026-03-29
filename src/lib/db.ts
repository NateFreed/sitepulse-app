import { supabase } from './supabase';
import type { Site, Audit, Competitor } from './types';

// Sites
export async function getSites(userId: string): Promise<Site[]> {
  const { data, error } = await supabase.from('st_sites').select('*').eq('user_id', userId).order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createSite(userId: string, url: string, name: string): Promise<Site> {
  const cleanUrl = url.replace(/\/$/, '').replace(/^https?:\/\//, '');
  const { data, error } = await supabase.from('st_sites').insert({ user_id: userId, url: `https://${cleanUrl}`, name, monitoring_enabled: false }).select().single();
  if (error) throw error;
  return data;
}

export async function deleteSite(siteId: string): Promise<void> {
  await supabase.from('st_sites').delete().eq('id', siteId);
}

// Audits
export async function getAudits(siteId: string, limit = 10): Promise<Audit[]> {
  const { data, error } = await supabase.from('st_audits').select('*').eq('site_id', siteId).order('created_at', { ascending: false }).limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function getLatestAudit(siteId: string): Promise<Audit | null> {
  const { data, error } = await supabase.from('st_audits').select('*').eq('site_id', siteId).order('created_at', { ascending: false }).limit(1).single();
  if (error) return null;
  return data;
}

export async function saveAudit(audit: Omit<Audit, 'id' | 'created_at'>): Promise<Audit> {
  const { data, error } = await supabase.from('st_audits').insert(audit).select().single();
  if (error) throw error;
  await supabase.from('st_sites').update({ last_audit_at: new Date().toISOString() }).eq('id', audit.site_id);
  return data;
}

// Competitors
export async function getCompetitors(siteId: string): Promise<Competitor[]> {
  const { data, error } = await supabase.from('st_competitors').select('*').eq('site_id', siteId);
  if (error) throw error;
  return data ?? [];
}

export async function addCompetitor(siteId: string, url: string, name: string): Promise<Competitor> {
  const { data, error } = await supabase.from('st_competitors').insert({ site_id: siteId, url, name }).select().single();
  if (error) throw error;
  return data;
}

export async function removeCompetitor(competitorId: string): Promise<void> {
  await supabase.from('st_competitors').delete().eq('id', competitorId);
}

// Free audit (no auth needed)
export async function saveFreeAudit(url: string, auditData: Omit<Audit, 'id' | 'created_at' | 'site_id'>): Promise<Audit> {
  // Create a temporary site record
  const { data: site } = await supabase.from('st_sites').insert({ url, name: new URL(url).hostname, monitoring_enabled: false }).select().single();
  if (!site) throw new Error('Failed to create site');
  return saveAudit({ ...auditData, site_id: site.id });
}
