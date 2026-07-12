"use client";

export default function FlowerPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className="sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
          }}
        />
      ))}

      <div className="light-ray light-left" />
      <div className="light-ray light-right" />
    </div>
  );
}