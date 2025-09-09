"use client";
import React, { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number; // in ms
  once?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
  variants?: "fade" | "slide" | "slide-left" | "slide-right" | "scale";
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  once = true,
  as = "div",
  variants = "slide",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  // Animation variants
  const getAnimationClasses = () => {
    switch (variants) {
      case "fade":
        return inView ? "opacity-100" : "opacity-0";
      case "slide":
        return inView 
          ? "opacity-100 translate-y-0 translate-x-0" 
          : "opacity-0 translate-y-6";
      case "slide-left":
        return inView 
          ? "opacity-100 translate-y-0 translate-x-0" 
          : "opacity-0 translate-y-6 -translate-x-4";
      case "slide-right":
        return inView 
          ? "opacity-100 translate-y-0 translate-x-0" 
          : "opacity-0 translate-y-6 translate-x-4";
      case "scale":
        return inView 
          ? "opacity-100 translate-y-0 scale-100" 
          : "opacity-0 translate-y-6 scale-90";
      default:
        return inView 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-6";
    }
  };

  const combinedClassName = [
    "transition-all duration-700 ease-out",
    "will-change-transform will-change-opacity",
    getAnimationClasses(),
    className,
  ].join(" ");

  // Use React.createElement to avoid TypeScript polymorphic component issues
  return React.createElement(
    as,
    {
      ref: ref,
      className: combinedClassName,
      style: { transitionDelay: `${delay}ms` },
    },
    children
  );
}