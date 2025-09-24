"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { useTransitionRouter } from 'next-view-transitions';

interface NavLinkProps {
  href: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  transitionClass?: string;
}

export default function NavLink({ 
  href, 
  children, 
  onClick, 
  className = "",
  transitionClass = "" 
}: NavLinkProps) {
  const pathname = usePathname();
  const router = useTransitionRouter();
  const isActive = pathname === href;

  const getTransitionClass = (path: string): string => {
    const classMap: { [key: string]: string } = {
      '/menu': 'navigating-to-menu',
      '/events': 'navigating-to-events',
      '/gallery': 'navigating-to-gallery',
      '/contact': 'navigating-to-contact',
      '/articles': 'navigating-to-article'
    };
    
    for (const [key, value] of Object.entries(classMap)) {
      if (path.startsWith(key)) return value;
    }
    return 'navigating-to-home';
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    const transitionClass = getTransitionClass(href);
    
    // Add navigation class for custom CSS animations
    document.documentElement.classList.add(transitionClass);

    const customAnimation = () => {
      // Ensure CSS animations are applied
      console.log('Transition started for:', href);
    };

    // Use the router with transition
    router.push(href, {
      onTransitionReady: customAnimation
    });

    // Clean up class after animation
    setTimeout(() => {
      document.documentElement.classList.remove(transitionClass);
    }, 1000);

    onClick?.();
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`relative p-2 cursor-pointer transition-all duration-500 group ${
        isActive 
          ? "text-emerald-400 font-semibold" 
          : "text-emerald-600 hover:text-emerald-300"
      } ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-500 group-hover:w-full ${
        isActive ? 'w-full' : ''
      }`} />
    </Link>
  );
}