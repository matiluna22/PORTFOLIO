import { Box, Typography } from '@mui/material';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <Box
      sx={{
        mb: { xs: 5, md: 6 },
        textAlign: align,
        maxWidth: align === 'center' ? 760 : 720,
        mx: align === 'center' ? 'auto' : 0,
      }}
    >
      <Typography
        variant="overline"
        color="primary.main"
        sx={{ display: 'inline-block', mb: 1.5 }}
      >
        {eyebrow}
      </Typography>
      <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.5rem' }, mb: description ? 2 : 0 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="subtitle1" color="text.secondary">
          {description}
        </Typography>
      )}
    </Box>
  );
}
