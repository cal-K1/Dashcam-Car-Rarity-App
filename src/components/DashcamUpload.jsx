import React, { useRef } from 'react';
import '../index.css';

function DashcamUpload({ onUpload, uploading }) {
  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    
    if (!file) return;

    // Show loading state
    setUploading(true);

    try {
      // Read the file as base64 for API upload
      const reader = new FileReader();
      
      reader.onloadend = async () => {
        const base64Image = reader.result; // Base64 string
        
        // Upload to backend API
        try {
          const response = await fetch('http://localhost:8000/upload', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ image: base64Image }),
          });

          if (!response.ok) {
            throw new Error(`Upload failed: ${response.status}`);
          }

          const data = await response.json();
          onUpload(data);
        } catch (error) {
          console.error('Upload error:', error);
          alert('Failed to upload image. Please try again.');
        } finally {
          setUploading(false);
        }
      };

      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error handling file:', error);
      setUploading(false);
    }
  };

  return (
    <div className="upload-wrapper">
      <div className={`upload-card ${uploading ? 'uploading' : ''}`}>
        <div className="upload-icon">
          {uploading ? (
            <svg className="animate-spin" width="48" height="48" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
          )}
        </div>

        <h3 className="upload-title">
          {uploading ? 'Uploading...' : 'Upload Dashboard Camera Image'}
        </h3>

        {!uploading && (
          <>
            <p className="upload-subtitle">
              Choose a file from your dashcam footage to identify the vehicle and discover its rarity!
            </p>

            <div 
              className={`file-input ${!fileInputRef.current ? 'invisible' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
            ></div>
          </>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="file-input-hidden"
        />

        <ul className="upload-features">
          <li>📸 Supports all common image formats (JPG, PNG, WebP)</li>
          <li>⚡ Fast processing via AI-powered backend</li>
          <li>🔒 Images processed securely - we don't store your photos</li>
        </ul>

        {uploading && (
          <div className="upload-status">
            <p>Please wait while we analyze your image...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashcamUpload;