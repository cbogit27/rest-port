"use client";

import { motion, HTMLMotionProps, Variants } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

interface MotionWrapperProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
}

export default function MotionWrapper({ children, ...props }: MotionWrapperProps) {
  const pathname = usePathname();

  // Clean up navigation classes on route change
  useEffect(() => {
    const cleanup = () => {
      document.documentElement.classList.remove(
        'navigating-to-home',
        'navigating-to-menu',
        'navigating-to-events',
        'navigating-to-gallery',
        'navigating-to-contact',
        'navigating-to-reservations',
        'navigating-to-articles'
      );
    };

    // Cleanup when component unmounts or pathname changes
    return cleanup;
  }, [pathname]);

  // Notepad-style animation settings based on route
  const getAnimationProps = () => {
    const baseTransition = {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const, // Smooth easing for notepad effect
    };

    // Notepad flip animations - pages flipping up/down
    if (pathname === '/menu') {
      return {
        initial: { 
          opacity: 0, 
          rotateX: -15,
          transformOrigin: "top center",
          y: -20
        },
        animate: { 
          opacity: 1, 
          rotateX: 0,
          transformOrigin: "top center",
          y: 0
        },
        exit: { 
          opacity: 0, 
          rotateX: 15,
          transformOrigin: "top center",
          y: 20
        }
      };
    } else if (pathname === '/events') {
      return {
        initial: { 
          opacity: 0, 
          rotateX: 15,
          transformOrigin: "bottom center",
          y: 20
        },
        animate: { 
          opacity: 1, 
          rotateX: 0,
          transformOrigin: "bottom center",
          y: 0
        },
        exit: { 
          opacity: 0, 
          rotateX: -15,
          transformOrigin: "bottom center",
          y: -20
        }
      };
    } else if (pathname === '/gallery') {
      return {
        initial: { 
          opacity: 0, 
          rotateX: -20,
          transformOrigin: "top center",
          scale: 0.95
        },
        animate: { 
          opacity: 1, 
          rotateX: 0,
          transformOrigin: "top center",
          scale: 1
        },
        exit: { 
          opacity: 0, 
          rotateX: 20,
          transformOrigin: "bottom center",
          scale: 0.95
        }
      };
    } else if (pathname === '/contact') {
      return {
        initial: { 
          opacity: 0, 
          rotateX: 20,
          transformOrigin: "bottom center",
          scale: 0.95
        },
        animate: { 
          opacity: 1, 
          rotateX: 0,
          transformOrigin: "center center",
          scale: 1
        },
        exit: { 
          opacity: 0, 
          rotateX: -20,
          transformOrigin: "top center",
          scale: 0.95
        }
      };
    } else if (pathname === '/reservations') {
      return {
        initial: { 
          opacity: 0, 
          rotateX: -10,
          transformOrigin: "center center",
          y: -15
        },
        animate: { 
          opacity: 1, 
          rotateX: 0,
          transformOrigin: "center center",
          y: 0
        },
        exit: { 
          opacity: 0, 
          rotateX: 10,
          transformOrigin: "center center",
          y: 15
        }
      };
    } else {
      // Home page - default notepad open effect
      return {
        initial: { 
          opacity: 0, 
          rotateX: -12,
          transformOrigin: "center top",
          y: -10
        },
        animate: { 
          opacity: 1, 
          rotateX: 0,
          transformOrigin: "center center",
          y: 0
        },
        exit: { 
          opacity: 0, 
          rotateX: 12,
          transformOrigin: "center bottom",
          y: 10
        }
      };
    }
  };

  const animationProps = getAnimationProps();

  return (
    <motion.div
      key={pathname}
      {...animationProps}
      transition={props.transition || {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }}
      className="page-wrapper min-h-screen w-full"
      style={{ perspective: "1000px" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}