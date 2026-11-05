import React, { useRef, useState } from 'react';
import { FaCloudUploadAlt, FaTrash } from 'react-icons/fa';
import { uploadMediaFile } from '../utils/media';

export default function MediaUploader({
  label,
  value,
  onChange,
  token,
  accept = 'image/*',
  placeholder = '/image.png أو https://...',
  type = 'image',
  onNotify,
}) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setProgress(0);
    try {
      const uploaded = await uploadMediaFile(file, token, setProgress);
      onChange(uploaded.url);
      onNotify?.('success', `تم رفع الملف بنجاح: ${file.name}`);
    } catch (err) {
      onNotify?.('error', err.message || 'فشل رفع الملف');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="admin-field">
      {label && <label>{label}</label>}
      <div className="upload-box">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
          <input
            type="text"
            className="admin-input"
            style={{ flex: '1 1 220px', direction: 'ltr' }}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
          />
          <input
            ref={fileRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            <FaCloudUploadAlt />
            {uploading ? `جاري الرفع ${progress}%` : type === 'video' ? 'رفع فيديو من الجهاز' : 'رفع صورة من الجهاز'}
          </button>
          {value && (
            <button
              type="button"
              className="admin-btn admin-btn-danger"
              onClick={() => onChange('')}
              title="مسح"
            >
              <FaTrash />
            </button>
          )}
        </div>

        {uploading && (
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        )}

        {value && type === 'image' && (
          <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={value}
              alt="Preview"
              style={{
                width: '96px',
                height: '68px',
                objectFit: 'cover',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.15)',
                background: '#000',
              }}
            />
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', direction: 'ltr', wordBreak: 'break-all' }}>{value}</span>
          </div>
        )}

        {value && type === 'video' && (
          <div style={{ marginTop: '0.75rem' }}>
            <video
              src={value}
              controls
              style={{ maxWidth: '320px', maxHeight: '180px', borderRadius: '8px', background: '#000' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
