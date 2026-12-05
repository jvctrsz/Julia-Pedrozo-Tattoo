import { ReactNode } from "react";
import SiteShell from "@/app/Components/SiteShell";

const SiteLayout = ({ children }: { children: ReactNode }) => {
  return <SiteShell>{children}</SiteShell>;
};

export default SiteLayout;
