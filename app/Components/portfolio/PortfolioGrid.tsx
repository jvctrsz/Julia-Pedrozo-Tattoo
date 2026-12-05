"use client";

import { useMemo, useState } from "react";
import { classNames } from "@/src/miscellaneous";
import {
  MAIN_WORK_CATEGORIES,
  WorkGalleryItem,
  WorkType,
  WORK_CATEGORIES,
} from "@/src/types/work";
import { PortfolioGallery } from "./PortfolioGallery";

interface WorksGridProps {
  type: WorkType;
  items: WorkGalleryItem[];
  galleryLabel: string;
  emptyMessage: string;
}

const categories = ["Todos", ...WORK_CATEGORIES];

export const WorksGrid = ({
  type,
  items,
  galleryLabel,
  emptyMessage,
}: WorksGridProps) => {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const showFilters = type === "realizado";

  const filteredItems = useMemo(() => {
    if (type === "disponivel") return items;
    if (activeFilter === "Todos") return items;
    if (activeFilter === "Outros") {
      return items.filter(
        (item) =>
          !item.category || !MAIN_WORK_CATEGORIES.includes(item.category),
      );
    }
    return items.filter((item) => item.category === activeFilter);
  }, [items, activeFilter, type]);

  return (
    <section className="pt-20 lg:pt-28">
      {showFilters && (
        <nav
          aria-label="Filtrar por categoria"
          className="py-4 sticky top-20 bg-white z-40 border-b border-black/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="flex flex-wrap gap-3 pb-2 items-center">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={activeFilter === category}
                    className={classNames(
                      "px-6 py-2 text-sm uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer",
                      activeFilter === category
                        ? "bg-black text-white"
                        : "bg-neutral-100 text-black hover:bg-neutral-200",
                    )}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <PortfolioGallery
        filteredItems={filteredItems}
        activeFilter={activeFilter}
        galleryLabel={galleryLabel}
        emptyMessage={emptyMessage}
        showCategory={showFilters}
        showQuote={type === "disponivel"}
      />
    </section>
  );
};

export default WorksGrid;
