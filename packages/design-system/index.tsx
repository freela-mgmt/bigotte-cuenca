import type { AnchorHTMLAttributes, ReactNode } from 'react';

export function Arrow({ diagonal = false, className = '' }: { diagonal?: boolean; className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`h-5 w-5 shrink-0 ${className}`}><path d={diagonal ? 'M6 18 18 6M6 6h12v12' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

export function Stars({ className = '' }: { className?: string }) {
  return <span className={`inline-flex gap-1 ${className}`} aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current"><path d="m10 1.7 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8Z" /></svg>)}</span>;
}

export function ActionLink({ children, className = '', secondary = false, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; secondary?: boolean }) {
  return <a {...props} className={`group inline-flex min-h-12 cursor-pointer items-center justify-center rounded-action border px-6 py-3 font-medium transition-[color,background-color,border-color] duration-hover ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${secondary ? 'border-current bg-transparent text-inherit' : 'border-cta bg-cta text-on-cta'} ${className}`}><span className="inline-flex items-center justify-center gap-5 transition-transform duration-100 ease-out motion-safe:group-active:scale-[.97] group-active:duration-feedback group-focus-visible:transform-none group-focus-visible:transition-none">{children}<Arrow className="transition-transform duration-hover ease-out motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1" /></span></a>;
}

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-6 text-xs font-semibold uppercase tracking-widest ${light ? 'text-on-primary' : 'text-muted-foreground'}`}>{children}</p>;
}
