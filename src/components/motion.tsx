"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DEFAULT_VIEWPORT = { once: true, amount: 0.18 };

type MotionTag = "article" | "div" | "li" | "ol" | "section" | "ul";

function getMotionComponent(tag: MotionTag) {
  switch (tag) {
    case "article":
      return motion.article;
    case "li":
      return motion.li;
    case "ol":
      return motion.ol;
    case "section":
      return motion.section;
    case "ul":
      return motion.ul;
    default:
      return motion.div;
  }
}

function fadeUpVariants(reducedMotion: boolean, delay = 0, distance = 24): Variants {
  return {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : distance,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: reducedMotion
        ? { duration: 0 }
        : {
            delay,
            duration: 0.65,
            ease: EASE,
          },
    },
  };
}

function staggerVariants(
  reducedMotion: boolean,
  delayChildren = 0.06,
  staggerChildren = 0.08
): Variants {
  return {
    hidden: {},
    visible: {
      transition: reducedMotion
        ? { delayChildren: 0, staggerChildren: 0 }
        : {
            delayChildren,
            staggerChildren,
          },
    },
  };
}

type RevealProps = {
  amount?: number;
  as?: MotionTag;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  inView?: boolean;
  id?: string;
  style?: React.CSSProperties;
};

export function MotionReveal({
  amount = DEFAULT_VIEWPORT.amount,
  as = "div",
  children,
  className,
  delay = 0,
  distance = 24,
  inView = true,
  ...props
}: RevealProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const MotionComponent = getMotionComponent(as) as typeof motion.div;
  const animationProps = inView
    ? { whileInView: "visible" as const, viewport: { once: true, amount } }
    : { animate: "visible" as const };

  return (
    <MotionComponent
      className={className}
      initial="hidden"
      variants={fadeUpVariants(reducedMotion, delay, distance)}
      {...animationProps}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

type MotionStaggerProps = {
  amount?: number;
  as?: MotionTag;
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  inView?: boolean;
  staggerChildren?: number;
  id?: string;
  style?: React.CSSProperties;
};

export function MotionStagger({
  amount = DEFAULT_VIEWPORT.amount,
  as = "div",
  children,
  className,
  delayChildren = 0.06,
  inView = true,
  staggerChildren = 0.08,
  ...props
}: MotionStaggerProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const MotionComponent = getMotionComponent(as) as typeof motion.div;
  const animationProps = inView
    ? { whileInView: "visible" as const, viewport: { once: true, amount } }
    : { animate: "visible" as const };

  return (
    <MotionComponent
      className={className}
      initial="hidden"
      variants={staggerVariants(reducedMotion, delayChildren, staggerChildren)}
      {...animationProps}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

type MotionItemProps = {
  as?: MotionTag;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  id?: string;
  style?: React.CSSProperties;
};

export function MotionItem({
  as = "div",
  children,
  className,
  delay = 0,
  distance = 20,
  ...props
}: MotionItemProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const MotionComponent = getMotionComponent(as) as typeof motion.div;

  return (
    <MotionComponent
      className={className}
      variants={fadeUpVariants(reducedMotion, delay, distance)}
      {...props}
    >
      {children}
    </MotionComponent>
  );
}

export function FloatingPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <MotionReveal
      className={className}
      distance={18}
      inView={false}
      style={{ transformOrigin: "center top" }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -4, 0],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : {
                duration: 10,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }
        }
      >
        {children}
      </motion.div>
    </MotionReveal>
  );
}

export function HeroSignature({
  className,
}: {
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                x: [0, 10, 0],
                y: [0, -8, 0],
                scale: [1, 1.015, 1],
              }
        }
        className="absolute inset-0"
        transition={
          reducedMotion
            ? undefined
            : {
                duration: 18,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }
        }
      >
        <div className="absolute left-[-8%] top-[10%] h-[24rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(125,211,252,0.11)_22%,rgba(56,189,248,0.06)_40%,transparent_72%)] blur-[72px]" />
        <div className="absolute left-1/2 top-[6%] h-[18rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08)_0%,rgba(148,163,184,0.05)_36%,transparent_74%)] blur-[72px]" />
        <div className="absolute bottom-[-18%] right-[-10%] h-[20rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.06)_0%,rgba(14,165,233,0.04)_34%,transparent_74%)] blur-[80px]" />
      </motion.div>

      <motion.div
        animate={reducedMotion ? undefined : { opacity: [0.26, 0.4, 0.26] }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_22%_24%,rgba(255,255,255,0.08),transparent_30%),radial-gradient(circle_at_70%_20%,rgba(125,211,252,0.05),transparent_24%)]"
        transition={
          reducedMotion
            ? undefined
            : {
                duration: 10,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }
        }
      />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/16 to-transparent" />
    </div>
  );
}

export function MotionSection(props: Omit<RevealProps, "as">) {
  return <MotionReveal as="section" {...props} />;
}

export function MotionFaqItem({
  answer,
  className,
  question,
}: {
  answer: string;
  className?: string;
  question: string;
}) {
  const reducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = React.useState(false);
  const contentId = React.useId();

  return (
    <motion.div
      className={cn("border-b border-slate-200 last:border-b-0", className)}
      layout
      transition={{ duration: reducedMotion ? 0 : 0.28, ease: EASE }}
    >
      <button
        aria-controls={contentId}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-6 text-left"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className="text-lg font-semibold text-slate-900 transition-colors hover:text-indigo-600">
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-slate-400"
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: EASE }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            id={contentId}
            initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.32, ease: EASE }}
          >
            <motion.p
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              className="section-copy pb-6 text-[0.985rem] text-slate-700"
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: EASE }}
            >
              {answer}
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
