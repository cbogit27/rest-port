"use client";

import { ChevronDown, X } from "lucide-react";
import LOGO from "../../public/img/logo.png";
import Image from "next/image";
import { useState } from "react";
import NavLink from "@/components/NavLink";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Alternative approach with more explicit typing
  const menuVariants: Variants = {
    closed: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  // Simplified link variants
  const linkVariants: Variants = {
    closed: { 
      opacity: 0, 
      x: -20
    },
    open: { 
      opacity: 1, 
      x: 0
    }
  };

  // Container variants for staggering
  const containerVariants: Variants = {
    closed: {},
    open: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/events", label: "Events" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact Us" }
  ];

  return (
    <nav className="container mx-auto px-6 py-8 max-w-7xl relative z-40">
      {/* Desktop Nav */}
      <div className="hidden md:flex items-center justify-between">
        <Link href="/" className="block hover:scale-105 transition-transform duration-300">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <Image src={LOGO} alt="Eats & Drinks logo" width={250} height={50} />
          </motion.div>
        </Link>

        <div className="flex items-center space-x-12">
          <ul className="flex space-x-8 text-lg font-light">
            {menuItems.map((item, index) => (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.3,
                  ease: "easeOut"
                }}
              >
                <NavLink href={item.href}>
                  {item.label}
                </NavLink>
              </motion.li>
            ))}
          </ul>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <NavLink href="/reservations">
              <button className="bg-emerald-600 text-white hover:bg-emerald-700 rounded-3xl px-6 py-2 uppercase text-sm font-light transition-all duration-300 shadow-lg hover:shadow-emerald-500/25">
                Make a Reservation
              </button>
            </NavLink>
          </motion.div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden flex flex-col items-center justify-center space-y-4">
        <NavLink href="/" className="block">
          <Image src={LOGO} alt="logo image" width={150} height={50} />
        </NavLink>

        <NavLink href="/reservations">
          <button className="bg-transparent hover:bg-emerald-400 text-emerald-600 hover:text-white border border-emerald-600 rounded-3xl px-6 py-2 uppercase text-sm font-normal transition-all duration-300">
            Make a Reservation
          </button>
        </NavLink>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
          className="uppercase text-lg text-emerald-500 tracking-wider cursor-pointer flex items-center space-x-2"
        >
          <span>{isOpen ? "Close" : "Menu"}</span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.button>
      </div>

      {/* Fixed Mobile Dropdown with AnimatePresence */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            key="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="md:hidden fixed top-0 left-0 w-full h-screen bg-gradient-to-br from-gray-900 to-black z-50 overflow-y-auto"
          >
            <motion.div 
              className="flex flex-col items-center justify-center h-full space-y-8 text-2xl font-light p-8"
              variants={containerVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  variants={linkVariants}
                  className="w-full text-center"
                >
                  <NavLink 
                    href={item.href} 
                    onClick={() => setIsOpen(false)}
                    className="block py-4 hover:bg-emerald-900/30 rounded-lg transition-all duration-300"
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              onClick={() => setIsOpen(false)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="cursor-pointer absolute top-8 right-8 text-emerald-400 hover:text-white transition-colors duration-300"
            >
              <X size={32} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}