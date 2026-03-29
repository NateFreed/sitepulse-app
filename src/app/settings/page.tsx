'use client';

import { useState } from 'react';

export default function SettingsPage() {
  const [siteUrl, setSiteUrl] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<'free' | 'pro'>('free');
  const [monitoring, setMonitoring] = useState({
    uptimeAlerts: true,
    speedDrop: true,
    sslExpiry: true,
    weeklyReport: false,
  });
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
  }

  const inputClass = "w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-foreground placeholder-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 text-sm";

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-8">
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>

      {/* Site info */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Site</h2>
        <div className="glow-card p-5 space-y-3">
          <div>
            <label className="text-xs text-muted mb-1.5 block">Primary URL</label>
            <input type="url" value={siteUrl} onChange={(e) => setSiteUrl(e.target.value)} placeholder="https://yoursite.com" className={inputClass} />
          </div>
          <div>
            <label className="text-xs text-muted mb-1.5 block">Alert Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alerts@company.com" className={inputClass} />
          </div>
        </div>
      </section>

      {/* Monitoring settings */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Monitoring</h2>
        <div className="glow-card p-5 space-y-3">
          <div>
            <label className="text-xs text-muted mb-1.5 block">Check frequency</label>
            <select className={inputClass} defaultValue="60">
              <option value="5">Every 5 minutes</option>
              <option value="15">Every 15 minutes</option>
              <option value="30">Every 30 minutes</option>
              <option value="60">Every hour</option>
            </select>
          </div>
        </div>
      </section>

      {/* Alerts */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Alerts</h2>
        <div className="glow-card p-5 space-y-3">
          {[
            { key: 'uptimeAlerts' as const, label: 'Downtime alerts', desc: 'Immediate email when your site goes down' },
            { key: 'speedDrop' as const, label: 'Performance drops', desc: 'Alert when page speed drops below threshold' },
            { key: 'sslExpiry' as const, label: 'SSL expiry warning', desc: 'Alert 30 days before your SSL certificate expires' },
            { key: 'weeklyReport' as const, label: 'Weekly performance report', desc: 'Speed, uptime, and SEO summary every Monday' },
          ].map((item) => (
            <label key={item.key} className="flex items-center justify-between cursor-pointer py-1">
              <div>
                <span className="text-sm text-foreground">{item.label}</span>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
              <div className={`w-10 h-5 rounded-full transition-colors cursor-pointer ${monitoring[item.key] ? 'bg-accent' : 'bg-border-light'}`}
                onClick={() => setMonitoring((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}>
                <div className={`w-4 h-4 rounded-full bg-white mt-0.5 transition-transform ${monitoring[item.key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Plan */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Subscription</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'free' as const, name: 'Free', price: '$0', features: '1 site, monthly audits' },
            { id: 'pro' as const, name: 'Pro', price: '$15/mo', features: '10 sites, real-time monitoring, competitor comparison, API' },
          ].map((tier) => (
            <button key={tier.id} onClick={() => setPlan(tier.id)}
              className={`glow-card p-4 text-left transition-all ${plan === tier.id ? '!border-accent' : ''}`}>
              <h3 className="text-sm font-semibold text-foreground">{tier.name}</h3>
              <p className="text-lg font-bold text-accent mt-1">{tier.price}</p>
              <p className="text-xs text-muted mt-2">{tier.features}</p>
              {plan === tier.id && <span className="text-[10px] text-accent font-medium mt-2 block">Current plan</span>}
            </button>
          ))}
        </div>
      </section>

      {/* Data */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Data</h2>
        <div className="glow-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-foreground">Export audit history</h3>
              <p className="text-xs text-muted">Download all past audit reports as PDF</p>
            </div>
            <button className="px-4 py-2 bg-surface border border-border rounded-xl text-xs text-muted hover:text-foreground transition-colors">Export</button>
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-danger">Danger Zone</h2>
        <div className="glow-card p-5 !border-danger/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-foreground">Delete account</h3>
              <p className="text-xs text-muted">Permanently remove all sites, audits, and monitoring data</p>
            </div>
            <button className="px-4 py-2 bg-danger/15 text-danger rounded-xl text-xs font-medium hover:bg-danger/25 transition-colors">Delete</button>
          </div>
        </div>
      </section>

      <button onClick={handleSave} disabled={saving}
        className="w-full py-3 bg-accent hover:bg-accent-light disabled:opacity-50 rounded-xl font-semibold text-white shadow-lg shadow-accent/25 transition-all">
        {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </div>
  );
}
