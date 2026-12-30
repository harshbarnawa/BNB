import React from 'react';

export default function StudioMedia({ media = {} }) {
  const { type = 'image', src, poster, alt = '', position = 'center', fit = 'cover' } = media;
  if (!src) return <div className="studio-media-fallback" aria-hidden="true"><span>BNB ✳</span></div>;
  if (type === 'video' || /\\.(mp4|webm|mov)(\\?|$)/i.test(src)) {
    return <video className="studio-media-element" src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-label={alt} style={{ objectPosition: position, objectFit: fit }} />;
  }
  return <img className="studio-media-element" src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position, objectFit: fit }} />;
}
