"use client";

export default function GoldDust() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {Array.from({ length: 40 }).map((_, index) => (
        <span
          key={index}
          className="gold-dust"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${12 + Math.random() * 12}s`,
          }}
        />
      ))}
    </div>
  );
}