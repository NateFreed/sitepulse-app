'use client';

import Tutorial, { TutorialStep } from './Tutorial';

const steps: TutorialStep[] = [
  {
    title: 'Free Website Audit',
    description: 'Enter any URL and SitePulse scans it for performance, SEO, accessibility, and security issues. Get a detailed score in under 30 seconds.',
  },
  {
    title: 'Actionable Recommendations',
    description: 'Every issue comes with a clear fix. Slow images? We tell you the exact dimensions and format. Missing meta tags? We generate them for you.',
  },
  {
    title: 'Track Improvements',
    description: 'Re-run audits over time and watch your score improve. The dashboard shows your progress and highlights what to fix next.',
  },
];

export default function AppTutorial() {
  return <Tutorial appName="SitePulse" steps={steps} accentColor="bg-accent" />;
}
