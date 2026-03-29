'use client';

interface ScoreGaugeProps {
  score: number;      // 0-100
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

function getScoreColor(score: number): string {
  if (score >= 90) return '#22c55e'; // green
  if (score >= 70) return '#f59e0b'; // amber
  if (score >= 50) return '#f97316'; // orange
  return '#ef4444'; // red
}

function getScoreLabel(score: number): string {
  if (score >= 90) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Needs Work';
  return 'Poor';
}

function getLetterGrade(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

export default function ScoreGauge({ score, size = 'lg', label }: ScoreGaugeProps) {
  const color = getScoreColor(score);
  const dimensions = size === 'lg' ? 200 : size === 'md' ? 140 : 80;
  const strokeWidth = size === 'lg' ? 10 : size === 'md' ? 8 : 6;
  const radius = (dimensions - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Use 270 degrees (3/4 circle) for the gauge
  const arcLength = circumference * 0.75;
  const offset = arcLength * (1 - score / 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: dimensions, height: dimensions }}>
        <svg className="w-full h-full" viewBox={`0 0 ${dimensions} ${dimensions}`}>
          {/* Background arc */}
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={0}
            strokeLinecap="round"
            transform={`rotate(135 ${dimensions / 2} ${dimensions / 2})`}
          />
          {/* Score arc */}
          <circle
            cx={dimensions / 2}
            cy={dimensions / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform={`rotate(135 ${dimensions / 2} ${dimensions / 2})`}
            style={{ transition: 'stroke-dashoffset 1s ease-out, stroke 0.3s' }}
          />
        </svg>
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {size === 'lg' ? (
            <>
              <span className="text-4xl font-bold text-foreground">{score}</span>
              <span className="text-sm text-muted">{getScoreLabel(score)}</span>
            </>
          ) : size === 'md' ? (
            <>
              <span className="text-2xl font-bold text-foreground">{score}</span>
              <span className="text-xs text-muted">{getLetterGrade(score)}</span>
            </>
          ) : (
            <span className="text-lg font-bold" style={{ color }}>{getLetterGrade(score)}</span>
          )}
        </div>
      </div>
      {label && <span className="text-xs text-muted mt-2 uppercase tracking-wider font-medium">{label}</span>}
    </div>
  );
}

export { getScoreColor, getScoreLabel, getLetterGrade };
