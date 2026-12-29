'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './aurey-case-study.module.css';

const poses = ['idle', 'blink', 'wink', 'laugh1', 'laugh2', 'laugh3', 'laugh4', 'laugh5', 'laugh6'] as const;
type Pose = (typeof poses)[number];

// Aurey's opening giggle, eight alternating frames, then a longer variation.
// Hover repeats the two variations. A tap or key press plays the cycle once.
const flail = Array.from({ length: 8 }, (_, i) => [i % 2 ? 'laugh3' : 'laugh2', 216] as const);
const sequence: readonly (readonly [Pose, number])[] = [
  ['laugh6', 350], ['laugh1', 650],
  ...flail, ['laugh4', 750],
  ...flail, ['laugh5', 700],
];

export function AureyCharacter() {
  const button = useRef<HTMLButtonElement>(null);
  const [pose, setPose] = useState<Pose>('idle');

  useEffect(() => {
    const target = button.current;
    if (!target) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    let visible = false;
    let playing: 'hover' | 'once' | null = null;

    function schedule(next: () => void, delay: number) {
      window.clearTimeout(timer);
      timer = window.setTimeout(next, delay);
    }

    function idle() {
      window.clearTimeout(timer);
      playing = null;
      setPose('idle');
      if (motion.matches || !visible || document.hidden) return;

      schedule(() => {
        const wink = Math.random() < 0.25;
        setPose(wink ? 'wink' : 'blink');
        schedule(idle, wink ? 220 : 90);
      }, 3500 + Math.random() * 1500);
    }

    function recover() {
      playing = null;
      if (motion.matches) return idle();
      setPose('laugh6');
      schedule(idle, 850);
    }

    function frame(index: number) {
      if (index === sequence.length) {
        if (playing !== 'hover') return recover();
        index = 2;
      }
      const [expression, hold] = sequence[index];
      setPose(expression);
      schedule(() => frame(index + 1), hold);
    }

    function play(trigger: 'hover' | 'once') {
      if (playing) return;
      window.clearTimeout(timer);
      playing = trigger;
      if (motion.matches) {
        setPose('laugh1');
        if (trigger === 'once') schedule(idle, 1000);
        return;
      }
      frame(0);
    }

    function enter(event: PointerEvent) {
      if (event.pointerType === 'mouse') play('hover');
    }

    function leave(event: PointerEvent) {
      if (event.pointerType === 'mouse' && playing === 'hover') recover();
    }

    // The native button also emits click for touch, Enter and Space.
    const activate = () => play('once');
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible || !playing) idle();
    });
    observer.observe(target);
    target.addEventListener('pointerenter', enter);
    target.addEventListener('pointerleave', leave);
    target.addEventListener('click', activate);
    document.addEventListener('visibilitychange', idle);
    motion.addEventListener('change', idle);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      target.removeEventListener('pointerenter', enter);
      target.removeEventListener('pointerleave', leave);
      target.removeEventListener('click', activate);
      document.removeEventListener('visibilitychange', idle);
      motion.removeEventListener('change', idle);
    };
  }, []);

  return (
    <button ref={button} type="button" className={styles.characterButton} aria-label="Tickle Aurey" data-pose={pose}>
      <span className={styles.characterFrames} aria-hidden="true">
        {poses.map(name => (
          <Image
            key={name}
            src={`/assets/projects/aurey/images/character/${name}.webp`}
            alt=""
            width={512}
            height={600}
            unoptimized
            draggable={false}
            style={{ opacity: name === pose ? 1 : 0 }}
          />
        ))}
      </span>
      <span className={styles.characterHint}>Hover or tap to tickle</span>
    </button>
  );
}
