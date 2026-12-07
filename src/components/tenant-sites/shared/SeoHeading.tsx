'use client';

import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';

const SeoHeadingContext = createContext<string | null>(null);

/** The value is resolved on the server; both initial HTML and hydration use it. */
export function SeoHeadingProvider({ h1, children }: { h1: string | null; children: ReactNode }) {
  return <SeoHeadingContext.Provider value={h1}>{children}</SeoHeadingContext.Provider>;
}

/** Keeps the incumbent markup/styles and falls back only when CRM has no H1. */
export function SeoH1({ children, style, dangerouslySetInnerHTML, primary = true, ...props }: ComponentProps<'h1'> & {primary?: boolean}) {
  const resolved = useContext(SeoHeadingContext);
  const h1 = primary ? resolved : null;
  const Tag = primary ? 'h1' : 'h2';
  const html = !h1 && dangerouslySetInnerHTML ? { dangerouslySetInnerHTML } : {};
  return <Tag {...props} {...html} style={{ ...(h1 ? { overflowWrap: 'anywhere' as const } : {}), ...style }} data-seo-heading-source={h1 ? 'crm' : undefined}>{html.dangerouslySetInnerHTML ? undefined : h1 ?? children}</Tag>;
}
