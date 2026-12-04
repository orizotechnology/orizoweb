"use client";

import { motion, useInView, type MotionStyle } from "framer-motion";
import { ReactNode, useEffect, useRef, useState, CSSProperties } from "react";

/* ═══════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════ */
const variants = {
  "fade-up":    { hidden: { opacity: 0, y: 48 },       visible: { opacity: 1, y: 0 } },
  "fade-down":  { hidden: { opacity: 0, y: -40 },      visible: { opacity: 1, y: 0 } },
  "fade-left":  { hidden: { opacity: 0, x: -56 },      visible: { opacity: 1, x: 0 } },
  "fade-right": { hidden: { opacity: 0, x: 56 },       visible: { opacity: 1, x: 0 } },
  "scale-up":   { hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1 } },
  "scale-in":   { hidden: { opacity: 0, scale: 0.75 }, visible: { opacity: 1, scale: 1 } },
  "flip-up":    { hidden: { opacity: 0, rotateX: 20, y: 40 }, visible: { opacity: 1, rotateX: 0, y: 0 } },
  "fade-in":    { hidden: { opacity: 0 },              visible: { opacity: 1 } },
};

export type RevealVariant = keyof typeof variants;

/* ═══════════════════════════════════════════════════
   REVEAL
   ═══════════════════════════════════════════════════ */
export function Reveal({
  children,
  delay    = 0,
  duration = 0.6,
  variant  = "fade-up",
  className = "",
  style,
}: {
  children:   ReactNode;
  delay?:     number;
  duration?:  number;
  variant?:   RevealVariant;
  className?: string;
  style?:     CSSProperties;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={variants[variant]}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={style as MotionStyle}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   STAGGER CONTAINER
   ═══════════════════════════════════════════════════ */
export function StaggerContainer({
  children,
  className    = "",
  style,
  staggerDelay = 0.1,
  variant      = "fade-up",
}: {
  children:      ReactNode;
  className?:    string;
  style?:        CSSProperties;
  staggerDelay?: number;
  variant?:      RevealVariant;
}) {
  const v = variants[variant];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: staggerDelay } } }}
      className={className}
      style={style as MotionStyle}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={v} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
              {child}
            </motion.div>
          ))
        : (
          <motion.div variants={v} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
            {children}
          </motion.div>
        )
      }
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   REVEAL ITEM — child of StaggerContainer
   ═══════════════════════════════════════════════════ */
export function RevealItem({
  children,
  className = "",
  style,
  variant   = "fade-up",
}: {
  children:   ReactNode;
  className?: string;
  style?:     CSSProperties;
  variant?:   RevealVariant;
}) {
  return (
    <motion.div
      variants={variants[variant]}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={style as MotionStyle}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   COUNTER
   ═══════════════════════════════════════════════════ */
function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0);
  const ref     = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const dur = 1800, t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / dur, 1);
          setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{value}{suffix}</span>;
}

export function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  return <AnimatedNumber target={target} suffix={suffix} />;
}

/* ═══════════════════════════════════════════════════
   SECTION HEADING
   ═══════════════════════════════════════════════════ */
export function SectionHeading({
  eyebrow, title, description, dark = false,
}: {
  eyebrow: string; title: string; description?: string; dark?: boolean;
}) {
  return (
    <Reveal variant="fade-up" className="mx-auto max-w-2xl text-center">
      <span
        className="eyebrow"
        style={dark ? { background: "rgba(249,115,22,0.15)", borderColor: "rgba(249,115,22,0.3)", color: "#FB923C" } : {}}
      >
        {eyebrow}
      </span>
      <h2 className="font-display" style={{ marginTop: 16, fontSize: "clamp(1.9rem,3.2vw,2.8rem)", fontWeight: 800, letterSpacing: "-0.04em", color: dark ? "#ffffff" : "#0F172A", lineHeight: 1.1 }}>
        {title}
      </h2>
      {description && (
        <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.75, color: dark ? "#94a3b8" : "#64748b" }}>
          {description}
        </p>
      )}
    </Reveal>
  );
}

/* ═══════════════════════════════════════════════════
   SLIDE IN LINE — animated orange underline
   ═══════════════════════════════════════════════════ */
export function SlideInLine({ color = "#F97316" }: { color?: string }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} style={{ overflow: "hidden", height: 3, borderRadius: 2, background: "rgba(0,0,0,0.06)", marginTop: 8 }}>
      <motion.div
        initial={{ scaleX: 0, transformOrigin: "left" }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{ height: "100%", background: color, borderRadius: 2 }}
      />
    </div>
  );
}
