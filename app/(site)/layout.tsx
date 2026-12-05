import { ReactNode } from "react";
import SiteShell from "@/app/Components/SiteShell";

export const revalidate = 86400;

const SiteLayout = ({ children }: { children: ReactNode }) => {
  return <SiteShell>{children}</SiteShell>;
};

export default SiteLayout;
