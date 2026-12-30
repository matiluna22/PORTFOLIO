import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface HollowMaskLogoProps {
  size?: number;
}

export function HollowMaskLogo({ size = 44 }: HollowMaskLogoProps) {
  const theme = useTheme();
  const blue = theme.palette.primary.main;
  const orange = theme.palette.secondary.main;
  const maskBase = theme.palette.mode === 'dark' ? '#F8FAFC' : '#0F172A';
  const eyeBg = theme.palette.mode === 'dark' ? '#0B1120' : '#F8FAFC';

  return (
    <Box
      component="svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      sx={{
        display: 'block',
        flexShrink: 0,
        filter: `drop-shadow(0 0 8px ${theme.palette.mode === 'dark' ? 'rgba(251, 146, 60, 0.35)' : 'rgba(234, 88, 12, 0.22)'})`,
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease',
        '&:hover': {
          transform: 'scale(1.1) rotate(-4deg)',
        },
      }}
    >
      {/* Mask outer contour */}
      <path
        d="M32 4C18 4 10 14 10 29c0 13 6.5 23.5 16.5 29.5L32 61l5.5-2.5C47.5 52.5 54 42 54 29 54 14 46 4 32 4z"
        fill={maskBase}
        stroke={blue}
        strokeWidth="2.4"
      />
      {/* Left orange Hollow stripes */}
      <path
        d="M17 13l7 6-3 3-6.5-5.5zM13.5 24l10 3.5-1.5 3.5-9.5-3zM14.5 35l9.5-1.5-.5 3.2-8.2 2z"
        fill={orange}
      />
      {/* Right blue accent stripes */}
      <path
        d="M47 13l-7 6 3 3 6.5-5.5zM50.5 24l-10 3.5 1.5 3.5 9.5-3z"
        fill={blue}
      />
      {/* Sharp angular Hollow eyes */}
      <path d="M18 28l11 3.5-4.5 5.5L17 34z" fill={eyeBg} />
      <path d="M46 28l-11 3.5 4.5 5.5L47 34z" fill={eyeBg} />
      {/* Glowing eye slits */}
      <path d="M21 31.2l5 1.6-2 2.1z" fill={orange} />
      <path d="M43 31.2l-5 1.6 2 2.1z" fill={blue} />
      {/* Grinning teeth / jaw lines */}
      <path
        d="M21 44.5Q32 49 43 44.5"
        fill="none"
        stroke={eyeBg}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M25 45.8v4M29.5 46.8v4.2M34.5 46.8v4.2M39 45.8v4"
        stroke={eyeBg}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Forehead split mark */}
      <path d="M32 6v14" stroke={orange} strokeWidth="2.4" strokeLinecap="round" />
    </Box>
  );
}
