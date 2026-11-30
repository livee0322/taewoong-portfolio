"use client";

import { createContext, useContext } from "react";
import { seedSnapshot } from "./seed";
import type { PortfolioSnapshot } from "./schema";

const ContentContext = createContext<PortfolioSnapshot>(seedSnapshot);

export function ContentProvider({ children, initialContent = seedSnapshot }: { children: React.ReactNode; initialContent?: PortfolioSnapshot }) {
  return <ContentContext.Provider value={initialContent}>{children}</ContentContext.Provider>;
}

export function usePortfolioContent() {
  return useContext(ContentContext);
}
