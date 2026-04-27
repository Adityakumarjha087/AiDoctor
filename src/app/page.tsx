import Link from "next/link";
import { Shield, Zap, FileSearch, HeartPulse } from "lucide-react";

export default function Home() {
  return (
    <div className="container">
      <section className="section" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h1 className="animate-fade-in">Understand Your Health <br /> <span style={{ color: 'var(--primary)', WebkitTextFillColor: 'initial' }}>With AI Intelligence</span></h1>
        <p className="animate-fade-in" style={{ fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 2.5rem', animationDelay: '0.2s' }}>
          Securely upload your medical reports and get instant, easy-to-understand insights powered by advanced Llama 3 AI.
        </p>
        <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', animationDelay: '0.4s' }}>
          <Link href="/signup" className="btn-primary">Get Started for Free</Link>
          <Link href="/login" className="btn-secondary">View Demo Dashboard</Link>
        </div>
      </section>

      <section className="section" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <Shield size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3>Privacy First</h3>
          <p>Your reports are stored securely and never shared with third parties.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <Zap size={32} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
          <h3>Instant Analysis</h3>
          <p>Get a comprehensive summary of your health reports in seconds.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <FileSearch size={32} color="var(--accent)" style={{ marginBottom: '1rem' }} />
          <h3>Easy Insights</h3>
          <p>Complex medical jargon translated into simple, actionable information.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <HeartPulse size={32} color="#ec4899" style={{ marginBottom: '1rem' }} />
          <h3>Health Tracking</h3>
          <p>Keep a digital history of all your medical documents in one place.</p>
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        <p>© 2026 HealthAI Assistant. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem', fontStyle: 'italic' }}>Important: Not a replacement for professional medical advice.</p>
      </footer>
    </div>
  );
}
