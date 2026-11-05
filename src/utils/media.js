export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  return trimmed.length > 0 && trimmed !== '#' && trimmed !== '/c';
}

export function parseVideoSource(url) {
  if (!isValidUrl(url)) return null;
  const trimmed = url.trim();

  // YouTube formats
  const ytMatch =
    trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch && ytMatch[1]) {
    return {
      type: 'embed',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo formats
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: 'embed',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return {
    type: 'video',
    src: trimmed,
  };
}

export function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

export async function uploadMediaFile(file, token, onProgress) {
  const initRes = await fetch('/api/admin/media/init', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      filename: file.name,
      mimeType: file.type || 'application/octet-stream',
      totalSize: file.size,
    }),
  });

  const initData = await initRes.json();
  if (!initRes.ok) {
    throw new Error(initData.error || 'فشل بدء رفع الملف.');
  }

  const { id, chunkSize, chunkCount } = initData;

  for (let i = 0; i < chunkCount; i++) {
    const start = i * chunkSize;
    const end = Math.min(file.size, start + chunkSize);
    const slice = file.slice(start, end);
    const arrayBuffer = await slice.arrayBuffer();

    const chunkRes = await fetch(`/api/admin/media/${id}/chunk/${i}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/octet-stream',
        Authorization: `Bearer ${token}`,
      },
      body: arrayBuffer,
    });

    if (!chunkRes.ok) {
      const errBody = await chunkRes.json().catch(() => ({}));
      throw new Error(errBody.error || `فشل رفع الجزء ${i + 1} من الملف.`);
    }

    if (onProgress) {
      onProgress(Math.round(((i + 1) / chunkCount) * 100));
    }
  }

  const completeRes = await fetch(`/api/admin/media/${id}/complete`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const completeData = await completeRes.json();
  if (!completeRes.ok) {
    throw new Error(completeData.error || 'فشل تأكيد رفع الملف.');
  }

  return completeData.file;
}
