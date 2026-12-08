import React, { useState } from 'react';

export default function SmartImage({
  src,
  alt = '',
  className = '',
  fallbackText = 'JK',
  accentColor = '#D4AF37',
  bgColor = '#1E293B',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center select-none ${className}`}
        style={{
          background: `radial-gradient(circle at 30% 25%, ${accentColor}33, ${bgColor})`,
          color: accentColor,
        }}
      >
        <span className="font-playfair text-3xl tracking-widest opacity-90">{fallbackText}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
