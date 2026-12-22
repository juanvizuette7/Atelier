"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type CheeseRainProps = {
  density?: "hero" | "soft";
};

type CheeseParticle = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  tilt: number;
};

function createParticles(count: number, mobile: boolean): CheeseParticle[] {
  const phases = Array.from({ length: count }, (_, index) =>
    (index + 0.15 + Math.random() * 0.7) / count,
  );
  for (let index = phases.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [phases[index], phases[swapIndex]] = [phases[swapIndex], phases[index]];
  }

  return phases.map((phase, id) => {
    const duration = 8 + Math.random() * 5.5;
    return {
      id,
      left: 1 + Math.random() * 98,
      size: (mobile ? 17 : 22) + Math.random() * (mobile ? 22 : 43),
      duration,
      delay: -phase * duration,
      tilt: -55 + Math.random() * 110,
    };
  });
}

export function CheeseRain({ density = "hero" }: CheeseRainProps) {
  const [particles, setParticles] = useState<CheeseParticle[]>([]);

  useEffect(() => {
    const getCount = (mobile: boolean) => {
      if (density === "soft") return mobile ? 5 : 9;
      return mobile ? 10 : 25;
    };

    const mobile = window.innerWidth < 680;
    setParticles(createParticles(getCount(mobile), mobile));

    const updateForBreakpoint = () => {
      const mobile = window.innerWidth < 680;
      setParticles((current) =>
        current.length === getCount(mobile)
          ? current
          : createParticles(getCount(mobile), mobile),
      );
    };

    window.addEventListener("resize", updateForBreakpoint);
    return () => window.removeEventListener("resize", updateForBreakpoint);
  }, [density]);

  if (!particles.length) return null;

  return (
    <div className={`cheese-rain cheese-rain-${density}`} aria-hidden="true">
      {particles.map((particle) => {
        return (
          <span
            className="cheese-fall"
            key={particle.id}
            style={{
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              animationDelay: `${particle.delay}s`,
              ["--fall-duration" as string]: `${particle.duration}s`,
              ["--tilt" as string]: `${particle.tilt}deg`,
            }}
          >
            <Image
              src="/images/atelier/quesos/queso-1.png"
              alt=""
              width={1227}
              height={980}
              sizes="60px"
              unoptimized
            />
          </span>
        );
      })}
    </div>
  );
}
