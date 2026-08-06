/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Base — deep blue-blacks
        'bfl-void':     '#010208',
        'bfl-black':    '#02040a',
        'bfl-navy':     '#060b16',
        'bfl-navy-2':   '#0a1020',
        'bfl-navy-3':   '#0e1830',
        'bfl-navy-4':   '#131f3a',
        // Glass
        'bfl-glass':    'rgba(6,11,22,0.82)',
        // Accents
        'bfl-cyan':     '#00e5ff',
        'bfl-cyan-dim': '#00b8cc',
        'bfl-cyan-deep':'#007a99',
        'bfl-violet':   '#7c3aed',
        'bfl-violet-2': '#a855f7',
        'bfl-violet-3': '#c084fc',
        'bfl-magenta':  '#e040fb',
        // Feedback
        'bfl-green':    '#00e096',
        'bfl-orange':   '#ff6d00',
        'bfl-red':      '#ff1744',
        // Text
        'bfl-white':    '#eef2ff',
        'bfl-gray-1':   '#a8b8d8',
        'bfl-gray-2':   '#4a5a7a',
        'bfl-gray-3':   '#1e2a40',
        // Landing page — warm ink + neon-detail accents (Editorial Street-Futurism)
        'bfl-ink':      '#100e0b',
        'bfl-ink-2':    '#1a1610',
        'bfl-ink-3':    '#251f16',
        'bfl-cream':    '#f5efe4',
        'bfl-muted':    '#ab9d89',
        'bfl-orange':      '#ff4520',
        'bfl-orange-dim':  '#cc3618',
        'bfl-teal':        '#17919c',
        'bfl-teal-dim':    '#0e6b74',
        'bfl-lime':        '#c8ff4d',
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        poster:  ['"Anton"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'display':       '-0.03em',
        'display-tight': '-0.04em',
      },
      backgroundImage: {
        'gradient-radial':    'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':     'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'bfl-hero':           'radial-gradient(ellipse at 22% 12%, rgba(0,229,255,0.13) 0%, transparent 52%), radial-gradient(ellipse at 82% 85%, rgba(124,58,237,0.15) 0%, transparent 52%), radial-gradient(ellipse at 55% 45%, rgba(124,58,237,0.04) 0%, transparent 38%)',
        'bfl-card':           'linear-gradient(135deg, rgba(6,11,22,0.92) 0%, rgba(2,4,10,0.97) 100%)',
        'bfl-glow-cyan':      'radial-gradient(ellipse at center, rgba(0,229,255,0.16) 0%, transparent 70%)',
        'bfl-glow-violet':    'radial-gradient(ellipse at center, rgba(124,58,237,0.2) 0%, transparent 70%)',
        'bfl-gradient-shift': 'linear-gradient(135deg, rgba(0,229,255,0.12), rgba(124,58,237,0.16), rgba(0,229,255,0.09))',
        'bfl-shimmer':        'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
      },
      boxShadow: {
        // Neon glows — cinematic strength
        'bfl-cyan':           '0 0 20px rgba(0,229,255,0.40), 0 0 60px rgba(0,229,255,0.15), 0 0 120px rgba(0,229,255,0.05)',
        'bfl-cyan-strong':    '0 0 30px rgba(0,229,255,0.60), 0 0 80px rgba(0,229,255,0.25), 0 0 160px rgba(0,229,255,0.08)',
        'bfl-violet':         '0 0 20px rgba(124,58,237,0.50), 0 0 60px rgba(124,58,237,0.20), 0 0 120px rgba(124,58,237,0.07)',
        'bfl-violet-strong':  '0 0 30px rgba(124,58,237,0.70), 0 0 80px rgba(124,58,237,0.30), 0 0 160px rgba(124,58,237,0.10)',
        // Cards
        'bfl-card':           '0 4px 40px rgba(0,0,0,0.72), 0 1px 0 rgba(255,255,255,0.04) inset, 0 -1px 0 rgba(0,0,0,0.30) inset',
        'bfl-card-hover':     '0 8px 60px rgba(0,0,0,0.82), 0 0 40px rgba(0,229,255,0.12), 0 1px 0 rgba(255,255,255,0.06) inset',
        'bfl-card-violet':    '0 8px 60px rgba(0,0,0,0.82), 0 0 40px rgba(124,58,237,0.16), 0 1px 0 rgba(255,255,255,0.06) inset',
        // Inner glows
        'bfl-inner-cyan':     'inset 0 0 40px rgba(0,229,255,0.06)',
        'bfl-inner-violet':   'inset 0 0 40px rgba(124,58,237,0.08)',
        // Neon-detail glows (landing page accents)
        'bfl-orange-detail':  '0 0 16px rgba(255,69,32,0.55), 0 0 44px rgba(255,69,32,0.22)',
        'bfl-teal-detail':    '0 0 16px rgba(23,145,156,0.50), 0 0 44px rgba(23,145,156,0.20)',
        'bfl-lime-detail':    '0 0 14px rgba(200,255,77,0.55), 0 0 36px rgba(200,255,77,0.20)',
      },
      animation: {
        'pulse-slow':       'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'glow-pulse':       'glowPulse 3s ease-in-out infinite',
        'glow-pulse-fast':  'glowPulse 1.5s ease-in-out infinite',
        'float':            'float 7s ease-in-out infinite',
        'float-slow':       'float 11s ease-in-out infinite',
        'float-delayed':    'float 8s ease-in-out 2s infinite',
        'soundwave':        'soundwave 1.2s ease-in-out infinite',
        'gradient-shift':   'gradientShift 8s ease-in-out infinite',
        'shimmer':          'shimmer 2.5s linear infinite',
        'spin-slow':        'spin 14s linear infinite',
        'spotlight-sweep':  'spotlightSweep 16s ease-in-out infinite alternate',
        'spotlight-sweep-slow': 'spotlightSweep 22s ease-in-out infinite alternate',
        'neon-dot-pulse':   'neonDotPulse 2.2s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.5', filter: 'brightness(0.88)' },
          '50%':      { opacity: '1',   filter: 'brightness(1.35)' },
        },
        spotlightSweep: {
          '0%':   { transform: 'translate(-10%, -30%)' },
          '50%':  { transform: 'translate(20%, 10%)' },
          '100%': { transform: 'translate(-5%, 35%)' },
        },
        neonDotPulse: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.55' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%':      { transform: 'translateY(-14px) rotate(0.5deg)' },
          '66%':      { transform: 'translateY(-7px) rotate(-0.4deg)' },
        },
        soundwave: {
          '0%, 100%': { transform: 'scaleY(0.4)' },
          '50%':      { transform: 'scaleY(1)' },
        },
        gradientShift: {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      backdropBlur: {
        xs:    '2px',
        '4xl': '80px',
      },
      blur: {
        '4xl': '80px',
        '5xl': '120px',
      },
    },
  },
  plugins: [],
}
