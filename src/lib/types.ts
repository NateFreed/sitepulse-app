export interface Site {
  id: string;
  user_id: string;
  url: string;
  name: string;
  monitoring_enabled: boolean;
  last_audit_at: string | null;
  created_at: string;
}

export interface Audit {
  id: string;
  site_id: string;
  url: string;
  overall_score: number;         // 0-100
  performance_score: number;     // 0-100
  seo_score: number;             // 0-100
  accessibility_score: number;   // 0-100
  best_practices_score: number;  // 0-100
  // Lighthouse metrics
  first_contentful_paint: number;  // ms
  largest_contentful_paint: number; // ms
  total_blocking_time: number;    // ms
  cumulative_layout_shift: number; // score
  speed_index: number;            // ms
  // AI analysis
  ai_summary: string | null;
  ai_recommendations: Recommendation[];
  device: 'mobile' | 'desktop';
  created_at: string;
}

export interface Recommendation {
  category: 'speed' | 'seo' | 'mobile' | 'security' | 'accessibility';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  fix_steps: string[];
}

export interface Competitor {
  id: string;
  site_id: string;
  url: string;
  name: string;
  last_audit_id: string | null;
  created_at: string;
}

export function getGrade(score: number): { letter: string; color: string } {
  if (score >= 90) return { letter: 'A', color: '#34d399' };
  if (score >= 80) return { letter: 'B', color: '#a3e635' };
  if (score >= 70) return { letter: 'C', color: '#fbbf24' };
  if (score >= 50) return { letter: 'D', color: '#f97316' };
  return { letter: 'F', color: '#ef4444' };
}
