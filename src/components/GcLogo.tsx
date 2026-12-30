import { Box } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

interface GcLogoProps {
  size?: number;
}

export function GcLogo({ size = 46 }: GcLogoProps) {
  const theme = useTheme();
  const blue = theme.palette.primary.main;
  const orange = theme.palette.secondary.main;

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
        filter: `drop-shadow(0 0 10px ${alpha(blue, theme.palette.mode === 'dark' ? 0.3 : 0.16)})`,
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease',
        '&:hover': {
          transform: 'scale(1.08)',
          filter: `drop-shadow(0 0 12px ${alpha(orange, 0.4)})`,
        },
      }}
    >
      {/* Subtle rounded container frame */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="16"
        fill={theme.palette.mode === 'dark' ? '#070C17' : '#F8FAFC'}
        stroke={alpha(blue, 0.35)}
        strokeWidth="2"
      />

      {/* Stylized G (Blue) on the left */}
      <path
        d="M34 21.5 A13.5 13.5 0 1 0 35.5 40.5 L35.5 32.5 L25 32.5"
        fill="none"
        stroke={blue}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Interlocked C (Orange) curving tightly around/into the right side */}
      <path
        d="M50.5 22.8 A13.5 13.5 0 1 0 50.5 41.2"
        fill="none"
        stroke={orange}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Connecting accent node where G bar links with C */}
      <circle cx="35.5" cy="32.5" r="3.1" fill={orange} />
    </Box>
  );
}
