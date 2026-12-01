import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // ============================================================
      // Terminal palette — phosphor green on near-black
      //
      //   Backgrounds: near-black with a faint green cast
      //   Text: off-white, green-grey scale (no blue/purple tint)
      //   Border: barely-there green line
      //   Accent (#39FF14): the ONLY chromatic colour
      //
      //   #39FF14 matches the phosphor green used on the GitHub
      //   profile README, so the two properties read as one brand.
      // ============================================================
      colors: {
        bg: '#060a07',
        surface: '#0b120c',
        surfaceRaised: '#101a11',
        text: '#e0f4e2',
        textMuted: '#8bad90',
        textSubtle: '#5d7a62',
        border: '#17291a',
        accent: '#39FF14',
        accentSoft: '#A6FF9E',
        accentInk: '#0c3d06',
        accentDim: '#1e5c1c',
        danger: '#ff6b5f',
        warn: '#ffcc00',
      },
      fontFamily: {
        // Display: JetBrains Mono — the name, headings, anything
        // that should read as "terminal".
        display: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        // Body: Inter — long-form prose only (about copy, bullets).
        body: ['Inter', 'system-ui', 'sans-serif'],
        // Mono / shell: JetBrains Mono for shell bits, code, chips.
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        shell: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        // Wide tracking for uppercase eyebrows
        wide2: '0.18em',
        wide3: '0.30em',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0, 0, 0, 0.5)',
        accentGlow: '0 0 18px rgba(57, 255, 20, 0.12)',
        accentStrong: '0 0 28px rgba(57, 255, 20, 0.24)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'pulse-accent': 'pulseAccent 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseAccent: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
