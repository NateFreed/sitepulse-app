'use client';

import ScoreGauge from './ScoreGauge';

interface CategoryCardProps {
  name: string;
  score: number;
  icon: string;
  issues: number;
  description: string;
  onClick?: () => void;
}

export default function CategoryCard({ name, score, icon, issues, description, onClick }: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className="glow-card p-5 text-left w-full hover:-translate-y-0.5 hover:shadow-lg transition-all"
    >
      <div className="flex items-start gap-4">
        <ScoreGauge score={score} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{icon}</span>
            <h3 className="text-sm font-semibold text-foreground">{name}</h3>
          </div>
          <p className="text-xs text-muted mb-2">{description}</p>
          {issues > 0 && (
            <span className="text-xs font-medium text-danger bg-danger/10 px-2 py-0.5 rounded-full">
              {issues} issue{issues !== 1 ? 's' : ''} found
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
