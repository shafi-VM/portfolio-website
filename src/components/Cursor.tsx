import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// A dot that tracks the pointer exactly, and a ring that trails it on a spring.
// Over a link the ring grows; elements with data-cursor="Label" show that label inside it.
// Only on devices with a precise pointer, and never with reduced motion.
const canUseCursor = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Cursor = () => {
  const [enabled] = useState(canUseCursor);
  const [hover, setHover] = useState<{ active: boolean; label: string }>({ active: false, label: '' });
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
      setHover(el ? { active: true, label: el.dataset.cursor ?? '' } : { active: false, label: '' });
    };
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = hover.label ? 84 : hover.active ? 52 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full border border-ink/70"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          backgroundColor: hover.label ? 'rgb(var(--ink))' : 'rgba(0,0,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        {hover.label && <span className="label text-[10px] text-paper">{hover.label}</span>}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-press"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hover.active ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
};

export default Cursor;
