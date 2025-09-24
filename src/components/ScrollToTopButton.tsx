"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-10 right-8 z-50 bg-gray-300 hover:bg-gray-800 hover:text-white text-black p-2 shadow-sm shadow-black transition-all duration-500 cursor-pointer"
        aria-label="Scroll to top"
      >
        <ChevronUp size={30} />
      </button>
    )
  );
}
