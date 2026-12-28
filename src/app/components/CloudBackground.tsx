"use client";

import styles from './CloudBackground.module.css';

// Deterministic placements avoid hydration mismatches and render-time randomness.
const clouds = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  top: `${(i * 17 + 9) % 70}%`,
  duration: `${40 + (i * 13) % 40}s`,
  delay: `-${(i * 29) % 100}s`,
  scale: 0.5 + (i * 0.19) % 0.5,
  opacity: 0.4 + (i * 0.13) % 0.4,
}));

export default function CloudBackground() {
  return (
    <div className={styles.sky}>
      {clouds.map((cloud) => (
        <div 
          key={cloud.id} 
          className={styles.cloudContainer}
          style={{ 
            top: cloud.top, 
            animationDuration: cloud.duration,
            animationDelay: cloud.delay,
            transform: `scale(${cloud.scale})`,
            opacity: cloud.opacity
          }}
        >
          {/* A simple blocky cloud made of 3 divs */}
          <div className={styles.cloudPart} style={{ width: '120px', height: '40px', top: '20px', left: '0px' }} />
          <div className={styles.cloudPart} style={{ width: '80px', height: '40px', top: '0px', left: '40px' }} />
          <div className={styles.cloudPart} style={{ width: '160px', height: '40px', top: '40px', left: '20px' }} />
        </div>
      ))}
    </div>
  );
}
