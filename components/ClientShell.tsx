'use client';

import dynamic from 'next/dynamic';
import { ThemeProvider } from '@/context/ThemeContext';

// ssr:false is only legal inside Client Components
const SmoothCursor   = dynamic(() => import('@/components/SmoothCursor'),   { ssr: false });
const ScrollProgress = dynamic(() => import('@/components/ScrollProgress'), { ssr: false });
const StarField      = dynamic(() => import('@/components/StarField'),      { ssr: false });
const Dock           = dynamic(() => import('@/components/Dock'),           { ssr: false });

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothCursor />
      <ScrollProgress />
      <StarField />
      <Dock />
      {children}
    </ThemeProvider>
  );
}
