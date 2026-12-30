import { alpha, createTheme, type Theme } from '@mui/material/styles';
import type { ColorMode } from '../types/portfolio';

declare module '@mui/material/styles' {
  interface Palette {
    surface: {
      subtle: string;
      elevated: string;
      code: string;
      border: string;
      glow: string;
    };
  }
  interface PaletteOptions {
    surface?: {
      subtle: string;
      elevated: string;
      code: string;
      border: string;
      glow: string;
    };
  }
}

const FONT_SANS = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const FONT_MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

export function createPortfolioTheme(mode: ColorMode): Theme {
  const isDark = mode === 'dark';

  const primaryMain = isDark ? '#38BDF8' : '#0284C7';
  const secondaryMain = isDark ? '#34D399' : '#059669';
  const bgDefault = isDark ? '#0B1120' : '#F8FAFC';
  const bgPaper = isDark ? '#111827' : '#FFFFFF';
  const textPrimary = isDark ? '#F1F5F9' : '#0F172A';
  const textSecondary = isDark ? '#94A3B8' : '#475569';
  const borderColor = isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 23, 42, 0.10)';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: primaryMain,
        light: isDark ? '#7DD3FC' : '#38BDF8',
        dark: isDark ? '#0284C7' : '#0369A1',
        contrastText: isDark ? '#0B1120' : '#FFFFFF',
      },
      secondary: {
        main: secondaryMain,
        light: isDark ? '#6EE7B7' : '#34D399',
        dark: isDark ? '#059669' : '#047857',
        contrastText: isDark ? '#0B1120' : '#FFFFFF',
      },
      background: {
        default: bgDefault,
        paper: bgPaper,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      divider: borderColor,
      surface: {
        subtle: isDark ? '#0F172A' : '#F1F5F9',
        elevated: isDark ? '#152036' : '#FFFFFF',
        code: isDark ? '#070C17' : '#0F172A',
        border: borderColor,
        glow: isDark ? alpha('#38BDF8', 0.12) : alpha('#0284C7', 0.08),
      },
    },
    shape: {
      borderRadius: 14,
    },
    typography: {
      fontFamily: FONT_SANS,
      h1: {
        fontWeight: 800,
        letterSpacing: '-0.03em',
        lineHeight: 1.08,
      },
      h2: {
        fontWeight: 700,
        letterSpacing: '-0.025em',
        lineHeight: 1.18,
      },
      h3: {
        fontWeight: 700,
        letterSpacing: '-0.015em',
        lineHeight: 1.25,
      },
      h4: {
        fontWeight: 700,
        lineHeight: 1.3,
      },
      h5: {
        fontWeight: 600,
        lineHeight: 1.35,
      },
      h6: {
        fontWeight: 600,
        lineHeight: 1.4,
      },
      subtitle1: {
        lineHeight: 1.65,
      },
      body1: {
        lineHeight: 1.7,
      },
      body2: {
        lineHeight: 1.6,
      },
      button: {
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '0.01em',
      },
      overline: {
        fontFamily: FONT_MONO,
        fontWeight: 600,
        letterSpacing: '0.12em',
        fontSize: '0.75rem',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            backgroundColor: bgDefault,
            color: textPrimary,
            overflowX: 'hidden',
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 10,
            paddingLeft: 20,
            paddingRight: 20,
            paddingTop: 10,
            paddingBottom: 10,
          },
        },
      },
      MuiCard: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            border: `1px solid ${borderColor}`,
            backgroundImage: 'none',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontFamily: FONT_MONO,
            fontWeight: 500,
            borderRadius: 8,
          },
        },
      },
    },
  });
}

export const MONO_FONT = FONT_MONO;
