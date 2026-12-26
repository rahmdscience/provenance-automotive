"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface ParallaxImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  position?: string;
  strength?: number;
}

/**
 * Image that drifts subtly against scroll. The moving wrapper is taller than
 * the visible frame so the image always covers it during translation.
 */
export function ParallaxImage({
  src,
  alt,
  priority = false,
  sizes = "100vw",
  className = "",
  imageClassName = "",
  position = "50% 50%",
  strength = 4,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden={false}
        style={reduceMotion ? { position: "absolute", inset: 0 } : { y }}
        initial={false}
        className={
          reduceMotion
            ? "absolute inset-0"
            : "absolute inset-x-0 -inset-y-[7%]"
        }
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover ${imageClassName}`}
          style={{ objectPosition: position }}
        />
      </motion.div>
    </div>
  );
}
