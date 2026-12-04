module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#F59E0B', 'on-primary': '#0F172A', secondary: '#FBBF24',
        cta: '#2563EB', 'on-cta': '#FFFFFF', background: '#FFFBEB',
        foreground: '#78350F', card: '#FFFFFF', 'card-foreground': '#78350F',
        muted: '#F1F2EF', 'muted-foreground': '#475569', border: '#FDE68A',
        destructive: '#DC2626', ring: '#000000', feature: '#FAFAFA',
      },
      fontFamily: { display: ['var(--font-outfit)', 'sans-serif'], sans: ['var(--font-work-sans)', 'sans-serif'] },
      fontSize: {
        hero: ['clamp(3.3rem, 6.3vw, 6.25rem)', { lineHeight: '.98', letterSpacing: '-.055em' }],
        section: ['clamp(2.5rem, 4vw, 4.5rem)', { lineHeight: '1.04', letterSpacing: '-.045em' }],
        brand: ['2.25rem', { lineHeight: '1', letterSpacing: '-.065em' }],
      },
      maxWidth: { shell: '82rem', proof: '16rem', 'proof-small': '14rem' },
      spacing: { section: 'clamp(4.5rem, 8vw, 8rem)', header: '5.5rem', 'portrait-mobile': '24rem' },
      minHeight: { hero: 'max(44rem, calc(100svh - 5.5rem))' },
      inset: { 'hero-photo': '37%', 'hero-proof': '12%' },
      borderRadius: { action: '.4rem', panel: '.75rem' },
      boxShadow: { proof: '8px 8px 0 rgb(15 23 42 / .08)' },
      transitionDuration: { feedback: '160ms', hover: '220ms', reveal: '240ms' },
      transitionTimingFunction: { out: 'cubic-bezier(.23,1,.32,1)' },
      keyframes: {
        'hero-title': { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        'hero-photo': { from: { opacity: 1, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        'hero-proof': { from: { opacity: 0, transform: 'translateY(6px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
      animation: {
        'hero-title': 'hero-title 420ms cubic-bezier(.23,1,.32,1) both',
        'hero-photo': 'hero-photo 500ms 70ms cubic-bezier(.23,1,.32,1) both',
        'hero-proof': 'hero-proof 320ms 120ms cubic-bezier(.23,1,.32,1) both',
      },
    },
  },
};
