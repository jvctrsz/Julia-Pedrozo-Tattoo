import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/config";

const PUBLIC_PATHS = [
  "/",
  "/portfolio",
  "/disponiveis",
  "/sobre",
  "/contatos",
  "/faq",
];

const sitemap = (): MetadataRoute.Sitemap => {
  return PUBLIC_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  }));
};

export default sitemap;
