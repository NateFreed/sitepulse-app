'use client';

import { useState } from 'react';

type Severity = 'critical' | 'warning' | 'info';

interface RecommendationCardProps {
  title: string;
  description: string;
  severity: Severity;
  category: string;
  fixSteps: string[];
  impact: string;
}

const SEVERITY_STYLES: Record<Severity, { badge: string; border: string; icon: string }> = {
  critical: {
    badge: 'bg-danger/15 text-danger',
    border: '!border-l-danger',
    icon: '🔴',
  },
  warning: {
    badge: 'bg-warning/15 text-warning',
    border: '!border-l-warning',
    icon: '🟡',
  },
  info: {
    badge: 'bg-accent/15 text-accent',
    border: '!border-l-accent',
    icon: '🔵',
  },
};

export default function RecommendationCard({ title, description, severity, category, fixSteps, impact }: RecommendationCardProps) {
  const [expanded, setExpanded] = useState(false);
  const style = SEVERITY_STYLES[severity];

  return (
    <div className={`glow-card border-l-4 ${style.border} overflow-hidden`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 text-left flex items-start gap-3"
      >
        <span className="text-sm mt-0.5">{style.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-foreground">{title}</h4>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${style.badge}`}>
              {severity}
            </span>
          </div>
          <p className="text-xs text-muted">{description}</p>
        </div>
        <span className={`text-muted transition-transform ${expanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-0 ml-8 space-y-3">
          {/* Impact */}
          <div>
            <span className="text-xs text-muted uppercase tracking-wider font-medium">Impact</span>
            <p className="text-xs text-foreground/80 mt-1">{impact}</p>
          </div>

          {/* How to fix */}
          <div>
            <span className="text-xs text-muted uppercase tracking-wider font-medium">How to Fix</span>
            <ol className="mt-1 space-y-1">
              {fixSteps.map((step, i) => (
                <li key={i} className="text-xs text-foreground/80 flex gap-2">
                  <span className="text-accent font-bold">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Category */}
          <span className="inline-block text-[10px] text-muted bg-surface border border-border rounded-full px-2 py-0.5">
            {category}
          </span>
        </div>
      )}
    </div>
  );
}
