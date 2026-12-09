"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Activity, LogOut, User as UserIcon } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="glass navbar" style={{ margin: '1rem', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: '1rem', zIndex: 100 }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--foreground)' }}>
        <Activity color="var(--primary)" />
        <span>HealthAI</span>
      </Link>

      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <ThemeToggle />
        {session ? (
          <>
            <Link href="/dashboard" style={{ color: 'var(--text-muted)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--foreground)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>Dashboard</Link>
            <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="nav-user" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--foreground)' }}>
                <UserIcon size={18} />
                <span>{session.user?.name}</span>
              </div>
              <button 
                onClick={() => signOut({ callbackUrl: '/' })}
                aria-label="Logout"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--error)', fontSize: '0.875rem' }}
              >
                <LogOut size={18} aria-hidden="true" />
                <span className="nav-label">Logout</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <Link href="/login" style={{ color: 'var(--foreground)' }}>Login</Link>
            <Link href="/signup" className="btn-primary" style={{ padding: '8px 20px' }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
