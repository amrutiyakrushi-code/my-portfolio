import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const x = useSpring(-100, { stiffness: 320, damping: 28 });
  const y = useSpring(-100, { stiffness: 320, damping: 28 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const move = (e) => {
      setVisible(true);
      x.set(e.clientX - 14);
      y.set(e.clientY - 14);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!visible) return null;
  return <motion.div className="custom-cursor" style={{ x, y }} aria-hidden="true" />;
}
