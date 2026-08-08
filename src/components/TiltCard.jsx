import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function TiltCard({ children, className = "", glare = true }) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const background = useMotionTemplate`radial-gradient(circle at ${pointerX}% ${pointerY}%, rgba(255,255,255,0.14), transparent 28%)`;

  const handleMove = (event) => {
    if (prefersReducedMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const xPct = (x / bounds.width) * 100;
    const yPct = (y / bounds.height) * 100;
    pointerX.set(xPct);
    pointerY.set(yPct);

    rotateY.set(((xPct - 50) / 50) * 7);
    rotateX.set(-((yPct - 50) / 50) * 7);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    pointerX.set(50);
    pointerY.set(50);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
      }
      className={`relative [perspective:1200px] ${className}`}
    >
      {glare ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70"
          style={{ background }}
        />
      ) : null}
      <div className="relative h-full [transform-style:preserve-3d]">{children}</div>
    </motion.div>
  );
}

export default TiltCard;
