"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import {
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";
import { FaWhatsapp } from "react-icons/fa";
import { classNames } from "@/src/miscellaneous";
import { getAvailableWorkWhatsAppUrl } from "@/src/config";
import {
  optimizeImage,
  getCloudinaryBlurURL,
  getDownloadImageURL,
} from "@/src/Utils/cloudinaryOptimization";
import {
  LOCAL_BLUR_DATA_URL,
  preloadImage,
  getNextImageURL,
} from "@/src/Utils/imageUtils";
import { WorkGalleryItem } from "@/src/types/work";

interface ImageLightboxProps {
  items: WorkGalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  showCategory?: boolean;
  showQuote?: boolean;
}

export const ImageLightbox = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
  showCategory = true,
  showQuote = false,
}: ImageLightboxProps) => {
  const isOpen = currentIndex !== null;
  const total = items.length;
  const [loadedIndex, setLoadedIndex] = useState<number | null>(null);
  const isImageLoaded = currentIndex !== null && loadedIndex === currentIndex;

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement;
      const id = setTimeout(() => closeButtonRef.current?.focus(), 50);
      return () => clearTimeout(id);
    } else {
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
        triggerRef.current = null;
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleFocusTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const dialog = closeButtonRef.current?.closest('[role="dialog"]');
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled"));

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleFocusTrap);
    return () => document.removeEventListener("keydown", handleFocusTrap);
  }, [isOpen]);

  useEffect(() => {
    if (currentIndex === null || total === 0) return;

    const prevIndex = (currentIndex - 1 + total) % total;
    const nextIndex = (currentIndex + 1) % total;

    const preload = (item: WorkGalleryItem) => {
      const isCloud = item.image.includes("res.cloudinary.com");
      const src = isCloud
        ? optimizeImage(item.image, 1200, "full")
        : item.image;
      preloadImage(getNextImageURL(src, 1200)).catch(() => {});
    };

    preload(items[prevIndex]);
    preload(items[nextIndex]);
  }, [currentIndex, items, total]);

  const handlePrev = useCallback(() => {
    if (currentIndex === null) return;
    onNavigate((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onNavigate]);

  const handleNext = useCallback(() => {
    if (currentIndex === null) return;
    onNavigate((currentIndex + 1) % total);
  }, [currentIndex, total, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, handlePrev, handleNext, onClose]);

  const current = currentIndex !== null ? items[currentIndex] : null;
  const isCloudinary = current?.image.includes("res.cloudinary.com");
  const imageMaxHeight = showQuote
    ? "calc(100dvh - 290px)"
    : "calc(100vh - 140px)";

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-200 flex items-center justify-center bg-black/95"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={
            current.title
              ? `Visualizando: ${current.title}`
              : "Visualizando arte disponível"
          }
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 z-10 flex items-center gap-2 text-white/70 hover:text-white transition-colors text-xs uppercase tracking-widest cursor-pointer"
            aria-label="Fechar visualização"
          >
            <span className="hidden sm:inline">Fechar</span>
            <XMarkIcon className="size-5" />
          </button>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="absolute top-5 left-1/2 -translate-x-1/2 text-white/50 text-xs uppercase tracking-widest select-none"
          >
            {(currentIndex ?? 0) + 1} / {total}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center size-11 border border-white/20 text-white/70 hover:text-white hover:border-white/60 transition-all cursor-pointer"
            aria-label="Imagem anterior"
          >
            <ChevronLeftIcon className="size-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center size-11 border border-white/20 text-white/70 hover:text-white hover:border-white/60 transition-all cursor-pointer"
            aria-label="Próxima imagem"
          >
            <ChevronRightIcon className="size-5" />
          </button>

          <figure
            className="relative flex flex-col items-center justify-center w-full h-full px-16 sm:px-24"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative w-full max-w-4xl mx-auto"
              style={{ maxHeight: imageMaxHeight }}
            >
              <div
                aria-hidden="true"
                className={classNames(
                  "absolute inset-0 transition-opacity duration-500",
                  isImageLoaded
                    ? "opacity-0 pointer-events-none"
                    : "opacity-100 shimmer-dark",
                )}
              />

              <Image
                key={currentIndex}
                src={optimizeImage(current.image, 1200, "full")}
                alt={
                  current.title && showCategory && current.category
                    ? `${current.title} — ${current.category} por Julia Pedrozo`
                    : current.title
                      ? `${current.title} por Julia Pedrozo`
                      : "Arte disponível para tatuagem por Julia Pedrozo"
                }
                width={1080}
                height={1350}
                className={classNames(
                  "w-full h-auto object-contain transition-opacity duration-500",
                  isImageLoaded ? "opacity-100" : "opacity-0",
                )}
                style={{ maxHeight: imageMaxHeight }}
                sizes="(max-width: 768px) 100vw, 1200px"
                priority
                placeholder="blur"
                blurDataURL={
                  isCloudinary
                    ? getCloudinaryBlurURL(current.image)
                    : LOCAL_BLUR_DATA_URL
                }
                onLoad={() => setLoadedIndex(currentIndex)}
              />
            </div>

            <figcaption className="mt-4 text-center">
              {showCategory && current.category && (
                <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
                  {current.category}
                </p>
              )}
              {current.title && <p className="text-white text-sm tracking-wide">
                {current.title}
              </p>}
              {showQuote && (
                <div className="mt-4 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <a
                    href={getDownloadImageURL(current.image)}
                    download
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-2 border border-white/15 px-4 py-3 text-xs uppercase tracking-wider text-white/70 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    aria-label={
                      current.title
                        ? `Baixar imagem de ${current.title}`
                        : "Baixar imagem desta arte"
                    }
                  >
                    <ArrowDownTrayIcon className="size-4" aria-hidden="true" />
                    Baixar imagem
                  </a>
                  <a
                    href={getAvailableWorkWhatsAppUrl(current.title, current.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center justify-center gap-2 border border-white/30 px-4 py-3 text-xs uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    aria-label={
                      current.title
                        ? `Solicitar orçamento para ${current.title} pelo WhatsApp`
                        : "Solicitar orçamento para esta arte pelo WhatsApp"
                    }
                  >
                    <FaWhatsapp size={16} aria-hidden="true" />
                    Orçar esta arte
                  </a>
                </div>
              )}
              {showQuote && (
                <p className="mt-3 text-xs text-white/40">
                  Dica: baixe a imagem e anexe na conversa para agilizar o
                  orçamento.
                </p>
              )}
            </figcaption>
          </figure>

          <nav
            aria-label="Navegação entre imagens"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 hidden sm:flex items-center"
          >
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(i);
                }}
                aria-label={`Ir para imagem ${i + 1}`}
                aria-current={i === currentIndex ? "true" : undefined}
                className="group flex h-6 min-w-6 items-center justify-center cursor-pointer"
              >
                <span
                  className={classNames(
                    "block h-1.5 transition-all duration-300",
                    i === currentIndex
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/30 group-hover:bg-white/60",
                  )}
                />
              </button>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageLightbox;
