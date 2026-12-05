"use client";

import { CSSProperties, ElementType, ReactNode, useEffect, useRef, useState } from "react";
import { classNames } from "@/src/miscellaneous";

interface RevealProps {
  as?: ElementType;
  delay?: number;
  offset?: number;
  className?: string;
  children: ReactNode;
}

const Reveal = ({
  as: Tag = "div",
  delay = 0,
  offset = 20,
  className,
  children,
}: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={classNames("reveal", isVisible && "is-visible", className)}
      style={
        {
          "--reveal-offset": `${offset}px`,
          transitionDelay: `${delay}s`,
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
};

export default Reveal;
