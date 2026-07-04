"use client";

export default function FlowerPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {Array.from({ length: 20 }).map((_, index) => (
        <span
          key={index}
          className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${8 + Math.random() * 8}s`,
          }}
        >
          🌸
        </span>
      ))}
    </div>
  );
}