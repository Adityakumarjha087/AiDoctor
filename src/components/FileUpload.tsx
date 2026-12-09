"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface FileUploadProps {
  onUploadSuccess: () => void;
}

export default function FileUpload({ onUploadSuccess }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setError(null);
      setSuccess(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
    multiple: false,
  });

  const extractTextFromPDF = async (file: File): Promise<string> => {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
      
      const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
      let fullText = "";
      
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(" ");
        fullText += pageText + "\n";
      }
      return fullText;
    } catch (err) {
      console.error("Client-side PDF extraction failed:", err);
      return "Failed to extract text from PDF locally.";
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      let extractedText = "";
      
      if (file.type === "application/pdf") {
        extractedText = await extractTextFromPDF(file);
      } else {
        extractedText = "This is a non-PDF file. Text extraction not supported in browser yet.";
      }

      if (extractedText.length < 50 && file.type === "application/pdf") {
        throw new Error("Could not extract enough text from the PDF. It might be an image-only scan.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("text", extractedText);

      const response = await fetch("/api/reports/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to upload file");
      }

      setSuccess(true);
      setFile(null);
      onUploadSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>Upload Medical Report</h3>
      
      <div 
        {...getRootProps()} 
        style={{ 
          border: '2px dashed var(--card-border)', 
          borderRadius: '12px', 
          padding: '3rem', 
          cursor: 'pointer',
          backgroundColor: isDragActive ? 'var(--primary-soft)' : 'transparent',
          transition: 'all 0.3s ease',
          borderColor: isDragActive ? 'var(--primary)' : 'var(--card-border)'
        }}
      >
        <input {...getInputProps()} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <Upload size={48} color={isDragActive ? 'var(--primary)' : 'var(--text-muted)'} />
          {isDragActive ? (
            <p style={{ color: 'var(--primary)' }}>Drop the file here...</p>
          ) : (
            <div>
              <p style={{ color: 'var(--foreground)', fontWeight: '500' }}>Click to upload or drag and drop</p>
              <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>PDF, PNG, JPG or DOCX (Max 10MB)</p>
            </div>
          )}
        </div>
      </div>

      {file && !uploading && !success && (
        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface)', padding: '1rem', borderRadius: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <FileText size={20} color="var(--primary)" />
            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{file.name}</span>
          </div>
          <button onClick={() => setFile(null)}><X size={20} color="var(--text-muted)" /></button>
        </div>
      )}

      {error && (
        <div style={{ marginTop: '1rem', color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', fontSize: '0.875rem' }}>
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div style={{ marginTop: '1rem', color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', fontSize: '0.875rem' }}>
          <CheckCircle size={16} />
          <span>Report analyzed successfully!</span>
        </div>
      )}

      <button 
        className="btn-primary" 
        style={{ width: '100%', marginTop: '1.5rem', opacity: (!file || uploading) ? 0.6 : 1, pointerEvents: (!file || uploading) ? 'none' : 'auto' }}
        onClick={handleUpload}
        disabled={!file || uploading}
      >
        {uploading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Loader2 className="animate-spin" size={20} />
            Analyzing with AI...
          </div>
        ) : (
          "Analyze Report"
        )}
      </button>

      <p style={{ fontSize: '0.75rem', marginTop: '1rem', fontStyle: 'italic' }}>
        * Disclaimer: This AI tool is for informational purposes only and is not medical advice.
      </p>
    </div>
  );
}
