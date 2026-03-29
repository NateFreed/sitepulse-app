'use client';

import ScoreGauge from './ScoreGauge';

interface CompetitorData {
  name: string;
  url: string;
  overallScore: number;
  categories: { name: string; score: number }[];
}

interface CompetitorComparisonProps {
  yourSite: CompetitorData;
  competitor: CompetitorData;
}

export default function CompetitorComparison({ yourSite, competitor }: CompetitorComparisonProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Competitor Comparison</h2>

      {/* Side by side gauges */}
      <div className="grid grid-cols-2 gap-6">
        <div className="glow-card p-5 text-center">
          <ScoreGauge score={yourSite.overallScore} size="md" />
          <h3 className="text-sm font-semibold text-foreground mt-3">{yourSite.name}</h3>
          <p className="text-xs text-muted truncate">{yourSite.url}</p>
        </div>
        <div className="glow-card p-5 text-center">
          <ScoreGauge score={competitor.overallScore} size="md" />
          <h3 className="text-sm font-semibold text-foreground mt-3">{competitor.name}</h3>
          <p className="text-xs text-muted truncate">{competitor.url}</p>
        </div>
      </div>

      {/* Category comparison bars */}
      <div className="glow-card p-5 space-y-4">
        {yourSite.categories.map((cat, i) => {
          const compCat = competitor.categories[i];
          const yourWins = cat.score >= (compCat?.score ?? 0);
          return (
            <div key={cat.name}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className={yourWins ? 'text-accent font-medium' : 'text-muted'}>{cat.score}</span>
                <span className="text-foreground/80 font-medium">{cat.name}</span>
                <span className={!yourWins ? 'text-accent font-medium' : 'text-muted'}>{compCat?.score ?? 0}</span>
              </div>
              <div className="flex gap-1 h-2">
                <div className="flex-1 flex justify-end">
                  <div
                    className={`h-full rounded-l-full ${yourWins ? 'bg-accent' : 'bg-muted/30'}`}
                    style={{ width: `${cat.score}%`, transition: 'width 0.8s' }}
                  />
                </div>
                <div className="flex-1">
                  <div
                    className={`h-full rounded-r-full ${!yourWins ? 'bg-accent' : 'bg-muted/30'}`}
                    style={{ width: `${compCat?.score ?? 0}%`, transition: 'width 0.8s' }}
                  />
                </div>
              </div>
            </div>
          );
        })}
        <div className="flex justify-between text-[10px] text-muted/50 pt-2 border-t border-border">
          <span>Your site</span>
          <span>Competitor</span>
        </div>
      </div>
    </div>
  );
}
