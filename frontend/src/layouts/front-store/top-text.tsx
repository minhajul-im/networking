import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "motion/react"; // Using your specified package

interface ParallaxProps {
  children: string;
  baseVelocity: number;
}

/* this is for the top text */
// .parallax {
//   overflow: hidden;
//   white-space: nowrap;
//   display: flex;
//   width: 100vw;
//   position: relative;
// }

// .scroller {
//   display: flex;
//   white-space: nowrap;
//   font-size: 4rem;
//   font-weight: bold;
// }

// .scroller span {
//   margin-right: 20px;
// }

function ParallaxText({ children, baseVelocity = 100 }: ParallaxProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // State and ref for dynamic text repeats
  const [repeatCount, setRepeatCount] = useState(4); // Default to 4
  const textRef = useRef<HTMLDivElement>(null);

  // Calculate number of repeats to fill viewport
  useEffect(() => {
    if (textRef.current) {
      const textWidth =
        textRef.current.children[0].getBoundingClientRect().width;
      const viewportWidth = window.innerWidth;
      // Add 1 for seamless looping
      const repeats = Math.ceil(viewportWidth / textWidth) + 1;
      setRepeatCount(repeats);
    }
  }, [children]);

  // Dynamic wrap range based on repeatCount
  const wrapRange = 100 / repeatCount;
  const x = useTransform(baseX, (v) => `${wrap(0, -wrapRange, v)}%`);

  const directionFactor = useRef<number>(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1; // Scroll up
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1; // Scroll down
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  // Generate dynamic number of text repeats
  const textElements = Array.from({ length: repeatCount }, (_, index) => (
    <span key={index}>{children} </span>
  ));

  return (
    <div className="parallax">
      <motion.div className="scroller" style={{ x }} ref={textRef}>
        {textElements}
      </motion.div>
    </div>
  );
}

export const TopText = () => {
  return (
    <section>
      <ParallaxText baseVelocity={-5}>Framer Motion</ParallaxText>
    </section>
  );
};

function wrap(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}
