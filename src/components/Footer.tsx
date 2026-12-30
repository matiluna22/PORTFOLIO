import { Box, Container, Stack, Typography } from '@mui/material';
import { BRAND } from '../data/portfolio';
import { MONO_FONT } from '../theme/theme';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        borderTop: '1px solid',
        borderColor: 'surface.border',
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="body2" color="text.secondary">
            © 2026 <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>{BRAND.name}</Box> · {BRAND.location}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontFamily: MONO_FONT }}
          >
            TypeScript + React + MUI · GitHub Pages
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
