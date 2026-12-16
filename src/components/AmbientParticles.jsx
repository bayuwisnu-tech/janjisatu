import React from 'react';

const ITEMS = [
  { left: '6%', delay: '0s', duration: '11s', size: 10 },
  { left: '16%', delay: '2.4s', duration: '13s', size: 14 },
  { left: '27%', delay: '1.1s', duration: '9.5s', size: 8 },
  { left: '39%', delay: '4.2s', duration: '12s', size: 12 },
  { left: '51%', delay: '0.6s', duration: '10.5s', size: 9 },
  { left: '63%', delay: '3.1s', duration: '14s', size: 13 },
  { left: '74%', delay: '1.8s', duration: '11.5s', size: 10 },
  { left: '84%', delay: '5.0s', duration: '12.5s', size: 11 },
  { left: '92%', delay: '2.9s', duration: '10s', size: 8 },
];

const STARS = [
  { top: '8%', left: '14%', delay: '0s', size: 4 },
  { top: '16%', left: '78%', delay: '1.2s', size: 5 },
  { top: '26%', left: '32%', delay: '2.1s', size: 3 },
  { top: '34%', left: '88%', delay: '0.7s', size: 4 },
  { top: '44%', left: '12%', delay: '1.9s', size: 5 },
  { top: '56%', left: '68%', delay: '0.4s', size: 3 },
  { top: '65%', left: '24%', delay: '2.6s', size: 4 },
  { top: '76%', left: '82%', delay: '1.5s', size: 5 },
  { top: '86%', left: '42%', delay: '0.9s', size: 3 },
  { top: '92%', left: '16%', delay: '2.3s', size: 4 },
];

export default function AmbientParticles({ type = 'gold-dust', color = '#DFB654' }) {
  if (!type) return null;

  if (type === 'stars') {
    return (
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden max-w-[460px] mx-auto">
        {STARS.map((s, idx) => (
          <span
            key={idx}
            className="absolute rounded-full"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              backgroundColor: color,
              boxShadow: `0 0 ${s.size * 3}px ${color}`,
              animation: `starTwinkle ${2.8 + (idx % 3)}s ease-in-out ${s.delay} infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (type === 'petals') {
    return (
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden max-w-[460px] mx-auto">
        {ITEMS.map((item, idx) => (
          <span
            key={idx}
            className="absolute -top-6 rounded-tl-[80%] rounded-br-[80%] rounded-tr-[20%] rounded-bl-[20%]"
            style={{
              left: item.left,
              width: item.size,
              height: item.size * 0.72,
              background:
                idx % 2 === 0
                  ? 'linear-gradient(135deg, #F9C6D4, #E89BB2)'
                  : 'linear-gradient(135deg, #FDE2EA, #F2B5C7)',
              boxShadow: '0 2px 6px rgba(204, 107, 136, 0.25)',
              animation: `petalFall ${item.duration} linear ${item.delay} infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (type === 'leaves') {
    return (
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden max-w-[460px] mx-auto">
        {ITEMS.map((item, idx) => (
          <span
            key={idx}
            className="absolute -top-6 rounded-tl-[90%] rounded-br-[90%]"
            style={{
              left: item.left,
              width: item.size * 0.9,
              height: item.size * 0.52,
              background:
                idx % 2 === 0
                  ? 'linear-gradient(135deg, #9BB695, #6C8B67)'
                  : 'linear-gradient(135deg, #D9B08C, #B87D5B)',
              opacity: 0.65,
              animation: `petalFall ${item.duration} linear ${item.delay} infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (type === 'bubbles') {
    return (
      <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden max-w-[460px] mx-auto">
        {ITEMS.slice(0, 7).map((item, idx) => (
          <span
            key={idx}
            className="absolute -bottom-6 rounded-full"
            style={{
              left: item.left,
              width: item.size * 0.9,
              height: item.size * 0.9,
              background: `radial-gradient(circle at 30% 30%, #ffffff, ${color}33)`,
              border: `1px solid ${color}33`,
              animation: `dustRise ${item.duration} linear ${item.delay} infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  // Default: rising warm gold dust / fireflies
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden max-w-[460px] mx-auto">
      {ITEMS.map((item, idx) => (
        <span
          key={idx}
          className="absolute -bottom-6 rounded-full"
          style={{
            left: item.left,
            width: Math.max(3, Math.round(item.size * 0.42)),
            height: Math.max(3, Math.round(item.size * 0.42)),
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}`,
            animation: `dustRise ${item.duration} linear ${item.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
