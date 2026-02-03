// app/utils/animations.ts
import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export const cardHover3D: Variants = {
  rest: { scale: 1, rotateX: 0, rotateY: 0, z: 0 },
  hover: { 
    scale: 1.05, 
    rotateX: 5, 
    rotateY: 5, 
    z: 50,
    transition: { duration: 0.4, type: "spring", stiffness: 300 } 
  }
};