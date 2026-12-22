'use client';
import { useRef } from 'react';
import { useGsapSection } from '../../lib/motion/use-motion-effects';
export function Reveal({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) { const ref = useRef<HTMLElement>(null); useGsapSection(ref); return <section id={id} tabIndex={id ? -1 : undefined} ref={ref} className={className}>{children}</section>; }
export function SplitHeading({ children }: { children: React.ReactNode }) { return <>{children}</>; }
