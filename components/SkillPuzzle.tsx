"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { puzzleSkills } from "@/data/skills";
import { cn } from "@/lib/utils";
import { SkillLogo } from "./SkillLogo";

const SIDE = 4;
const EMPTY = puzzleSkills.length;

type Board = { slots: number[]; moved: number };

const start: Board = { slots: [4, 9, 2, 7, 0, 11, 5, 14, 3, 8, EMPTY, 1, 12, 6, 13, 10], moved: -1 };

function neighbors(slot: number) {
  const row = Math.floor(slot / SIDE);
  const column = slot % SIDE;
  return [
    row > 0 && slot - SIDE,
    row < SIDE - 1 && slot + SIDE,
    column > 0 && slot - 1,
    column < SIDE - 1 && slot + 1,
  ].filter((n): n is number => n !== false);
}

function slide(board: Board, slot: number): Board {
  const gap = board.slots.indexOf(EMPTY);
  if (!neighbors(gap).includes(slot)) return board;
  const slots = [...board.slots];
  const moved = slots[slot];
  slots[gap] = moved;
  slots[slot] = EMPTY;
  return { slots, moved };
}

export function SkillPuzzle({ className }: { className?: string }) {
  const [board, setBoard] = useState(start);
  const root = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(0);
  const visible = useInView(root, { amount: 0.3 });
  const still = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-1, 1], [-9, 9]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(y, [-1, 1], [9, -9]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    if (!visible || still) return;
    const timer = setInterval(() => {
      if (document.hidden || Date.now() - lastTouch.current < 3500) return;
      setBoard((current) => {
        const options = neighbors(current.slots.indexOf(EMPTY)).filter((slot) => current.slots[slot] !== current.moved);
        return slide(current, options[Math.floor(Math.random() * options.length)]);
      });
    }, 1300);
    return () => clearInterval(timer);
  }, [visible, still]);

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || still) return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - box.left) / box.width) * 2 - 1);
    y.set(((e.clientY - box.top) / box.height) * 2 - 1);
  }
  function rest() {
    x.set(0);
    y.set(0);
  }

  return (
    <div ref={root} aria-hidden="true" onPointerMove={tilt} onPointerLeave={rest} className={cn("select-none [perspective:1100px]", className)}>
      <motion.div style={{ rotateX, rotateY }} className="relative aspect-square rounded-[28px] border bg-muted p-2">
        <div className="relative size-full">
          {puzzleSkills.map((skill, tile) => {
            const slot = board.slots.indexOf(tile);
            const place = { x: `${(slot % SIDE) * 100}%`, y: `${Math.floor(slot / SIDE) * 100}%` };
            const active = board.moved === tile;
            return (
              <motion.div
                key={skill.name}
                initial={false}
                animate={place}
                transition={{ type: "spring", stiffness: 210, damping: 25 }}
                onPointerDown={() => {
                  lastTouch.current = Date.now();
                  setBoard((current) => slide(current, current.slots.indexOf(tile)));
                }}
                className={cn("absolute left-0 top-0 size-1/4 p-1.5", active && "z-10")}
              >
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title={skill.name}
                  className={cn("flex size-full cursor-pointer flex-col items-center justify-center gap-[9%] rounded-2xl border bg-surface transition-colors duration-500", active && "border-accent bg-accent-soft")}
                >
                  <SkillLogo skill={skill} className="size-[42%]" />
                  <span className="max-w-full truncate text-[10px] font-medium leading-none text-subtle sm:text-[11px] lg:text-xs">{skill.name}</span>
                </motion.span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
