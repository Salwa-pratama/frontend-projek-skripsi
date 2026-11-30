import type { ReactNode } from "react";
import { HomeLayoutClient } from "./home-layout-client";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return <HomeLayoutClient>{children}</HomeLayoutClient>;
}
