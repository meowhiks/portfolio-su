import { StrictMode, type ReactNode } from 'react';

export function Layout({ children }: { children: ReactNode }) {
  return <StrictMode>{children}</StrictMode>;
}
