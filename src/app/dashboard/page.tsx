"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import FileUpload from "@/components/FileUpload";
import ReportCard from "@/components/ReportCard";
import { Loader2, FileText, Plus } from "lucide-react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  const fetchReports = async () => {
    try {
      const res = await fetch("/api/reports");
      const data = await res.json();
      if (res.ok) {
        setReports(data.reports);
      }
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchReports();
    }
  }, [status, router]);

  if (status === "loading" || loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '3rem 0' }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem' }}>Welcome, {session?.user?.name}</h2>
          <p>Manage and analyze your medical documents.</p>
        </div>
        <button 
          className="btn-primary" 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          onClick={() => setShowUpload(!showUpload)}
        >
          {showUpload ? "View Reports" : <><Plus size={20} /> Upload Report</>}
        </button>
      </header>

      {showUpload ? (
        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <FileUpload onUploadSuccess={() => {
            fetchReports();
            setTimeout(() => setShowUpload(false), 2000);
          }} />
        </div>
      ) : (
        <div className="animate-fade-in">
          {reports.length === 0 ? (
            <div className="glass-card" style={{ padding: '5rem 2rem', textAlign: 'center', background: 'var(--surface)' }}>
              <FileText size={64} color="var(--card-border)" style={{ marginBottom: '1.5rem' }} />
              <h3>No reports found</h3>
              <p style={{ marginBottom: '2rem' }}>Upload your first medical report to get AI-powered insights.</p>
              <button className="btn-primary" onClick={() => setShowUpload(true)}>Upload Now</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h4 style={{ color: 'var(--foreground)', marginBottom: '1rem' }}>Recent Reports ({reports.length})</h4>
              {reports.map((report) => (
                <ReportCard key={report._id} report={report} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
