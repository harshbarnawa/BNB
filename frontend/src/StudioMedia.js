import React, { useEffect, useState } from 'react';

export default function StudioMedia({ media = {} }) {
  const { type = 'image', src, poster, alt = '', position = 'center', fit = 'cover' } = media;
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (!src || failed) return <div className="studio-media-fallback" role="img" aria-label={alt || 'BNB creative preview'}><span>BNB ✳</span></div>;
  const style = { objectPosition: position, objectFit: fit };
  if (type === 'video' || /\.(mp4|webm|mov)(\?|$)/i.test(src)) {
    return <video className="studio-media-element" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={alt} style={style} onError={() => setFailed(true)} />;
  }
  return <img className="studio-media-element" src={src} alt={alt} loading="lazy" decoding="async" style={style} onError={() => setFailed(true)} />;
}
