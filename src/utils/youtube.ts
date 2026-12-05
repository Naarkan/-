export function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id || null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.replace('/embed/', '').split('/')[0];
        return id || null;
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.replace('/shorts/', '').split('/')[0];
        return id || null;
      }
      const v = parsed.searchParams.get('v');
      if (v) return v;
    }
  } catch {
    // Fallback regex if URL lacks protocol
    const match = trimmed.match(/(?:youtu\.be\/|v=|\/embed\/)([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : null;
  }

  return null;
}

export function toYouTubeEmbedUrl(rawUrl: string): string {
  const id = extractYouTubeId(rawUrl);
  if (id) {
    return `https://www.youtube.com/embed/${id}?rel=0`;
  }
  return rawUrl;
}

export function toYouTubeWatchUrl(rawUrl: string): string {
  const id = extractYouTubeId(rawUrl);
  if (id) {
    return `https://www.youtube.com/watch?v=${id}`;
  }
  return rawUrl;
}
