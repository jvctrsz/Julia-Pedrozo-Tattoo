"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { classNames } from "@/src/miscellaneous";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuHidden, setIsMenuHidden] = useState(true);
  const pathname = usePathname();
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const toggleMenu = () => {
    if (!isOpen) setIsMenuHidden(false);
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/portfolio", label: "Portfólio" },
    { path: "/disponiveis", label: "Disponíveis" },
    { path: "/sobre", label: "Sobre" },
    { path: "/contatos", label: "Contatos" },
    { path: "/faq", label: "FAQ" },
  ];

  return (
    <nav
      aria-label="Principal"
      className={classNames(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
        "bg-black/90 backdrop-blur-sm",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 justify-between items-center">
          <Link href="/" className="text-2xl leading-none uppercase">
            <span className="text-white">Julia</span>
            <span className="text-white/60">Pedrozo</span>
          </Link>

          <ul
            className="hidden md:flex items-center gap-5 lg:gap-8"
            role="list"
          >
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={classNames(
                    "text-sm uppercase tracking-wider transition-colors",
                    pathname === link.path
                      ? "text-white"
                      : "text-white/60 hover:text-white",
                  )}
                  aria-current={pathname === link.path ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            ref={menuButtonRef}
            onClick={toggleMenu}
            className="md:hidden inline-flex size-10 items-center justify-center text-white"
            aria-label="Menu de navegação"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <XMarkIcon className="size-6" />
            ) : (
              <Bars3Icon className="size-6" />
            )}
          </button>
        </div>

        <div
          hidden={isMenuHidden}
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget) return;
            setIsMenuHidden(!isOpen);
          }}
          className={classNames(
            "md:hidden grid border-t border-white/10 transition-all duration-300 ease-out starting:grid-rows-[0fr] starting:opacity-0",
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <ul id="mobile-menu" className="flex flex-col gap-4 pt-6 pb-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={classNames(
                      "text-sm uppercase tracking-wider transition-colors",
                      pathname === link.path ? "text-white" : "text-white/60",
                    )}
                    aria-current={pathname === link.path ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
