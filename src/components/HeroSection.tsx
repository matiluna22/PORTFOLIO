import { Box, Button, Chip, Container, Divider, Grid, Paper, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TerminalIcon from '@mui/icons-material/Terminal';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { BRAND, HERO_METRICS } from '../data/portfolio';
import { MONO_FONT } from '../theme/theme';

const TERMINAL_LINES = [
  { key: 'brand', value: '"ByteMax Web Design & Dev"' },
  { key: 'profile', value: '"Vibecoder · Full-Cycle Web"' },
  { key: 'stack', value: '["TypeScript", "React", "MUI"]' },
  { key: 'workflow', value: '"PO → UX → DBA → Dev → Guardian"' },
  { key: 'service', value: '"100% personalizado + soporte"' },
  { key: 'ops', value: '"Correos corporativos · Backups diarios"' },
];

export function HeroSection() {
  return (
    <Box
      id="inicio"
      component="section"
      sx={(theme) => ({
        position: 'relative',
        pt: { xs: 7, md: 11 },
        pb: { xs: 7, md: 10 },
        backgroundImage: `radial-gradient(circle at 18% 12%, ${alpha(
          theme.palette.primary.main,
          theme.palette.mode === 'dark' ? 0.16 : 0.10,
        )}, transparent 42%), radial-gradient(circle at 86% 24%, ${alpha(
          theme.palette.secondary.main,
          theme.palette.mode === 'dark' ? 0.12 : 0.08,
        )}, transparent 38%)`,
      })}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
          <Grid item xs={12} md={7}>
            <Stack spacing={2.5}>
              <Stack direction="row" spacing={1.2} flexWrap="wrap" useFlexGap alignItems="center">
                <Chip
                  icon={<VerifiedOutlinedIcon />}
                  label={BRAND.heroEyebrow}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
                <Chip
                  icon={<LocationOnOutlinedIcon />}
                  label={BRAND.location}
                  size="small"
                  variant="outlined"
                  sx={{ borderColor: 'surface.border', color: 'text.secondary' }}
                />
              </Stack>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.35rem', sm: '3.1rem', md: '3.65rem' },
                }}
              >
                {BRAND.heroTitle}
              </Typography>

              <Typography
                variant="subtitle1"
                color="text.secondary"
                sx={{ fontSize: { xs: '1.02rem', md: '1.12rem' }, maxWidth: 620 }}
              >
                {BRAND.heroDescription}
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.8} sx={{ pt: 1 }}>
                <Button
                  href="#proyectos"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  Ver proyectos
                </Button>
                <Button href="#stack" variant="outlined" size="large" color="inherit" sx={{ borderColor: 'surface.border' }}>
                  Por qué TS + React + MUI
                </Button>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={(theme) => ({
                borderRadius: 3,
                overflow: 'hidden',
                backgroundColor: theme.palette.surface.code,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                boxShadow:
                  theme.palette.mode === 'dark'
                    ? `0 24px 60px ${alpha('#000000', 0.45)}`
                    : `0 20px 50px ${alpha('#0F172A', 0.14)}`,
              })}
            >
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  px: 2,
                  py: 1.4,
                  borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <TerminalIcon sx={{ fontSize: 16, color: 'primary.light' }} />
                  <Typography sx={{ fontFamily: MONO_FONT, fontSize: '0.78rem', color: 'grey.300' }}>
                    bytemax.config.ts
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.8}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'error.main', opacity: 0.8 }} />
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'warning.main', opacity: 0.8 }} />
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'success.main', opacity: 0.8 }} />
                </Stack>
              </Stack>

              <Box sx={{ p: { xs: 2.5, sm: 3 }, fontFamily: MONO_FONT, fontSize: '0.84rem', lineHeight: 1.9 }}>
                <Typography component="div" sx={{ fontFamily: 'inherit', fontSize: 'inherit', color: 'grey.400' }}>
                  <Box component="span" sx={{ color: 'primary.light' }}>export const</Box>{' '}
                  <Box component="span" sx={{ color: 'grey.100' }}>studio</Box> = {'{'}
                </Typography>
                {TERMINAL_LINES.map((line) => (
                  <Typography
                    key={line.key}
                    component="div"
                    sx={{ fontFamily: 'inherit', fontSize: 'inherit', pl: 2 }}
                  >
                    <Box component="span" sx={{ color: 'secondary.light' }}>{line.key}</Box>
                    <Box component="span" sx={{ color: 'grey.400' }}>: </Box>
                    <Box component="span" sx={{ color: 'grey.100' }}>{line.value}</Box>
                    <Box component="span" sx={{ color: 'grey.500' }}>,</Box>
                  </Typography>
                ))}
                <Typography component="div" sx={{ fontFamily: 'inherit', fontSize: 'inherit', color: 'grey.400' }}>
                  {'}'} <Box component="span" sx={{ color: 'primary.light' }}>as const</Box>;
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Paper
          elevation={0}
          sx={{
            mt: { xs: 6, md: 8 },
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'surface.border',
            backgroundColor: 'background.paper',
          }}
        >
          <Grid container spacing={3}>
            {HERO_METRICS.map((metric, idx) => (
              <Grid item xs={6} md={3} key={metric.label} sx={{ position: 'relative' }}>
                <Stack spacing={0.4} sx={{ pl: { md: idx > 0 ? 2.5 : 0 } }}>
                  {idx > 0 && (
                    <Divider
                      orientation="vertical"
                      flexItem
                      sx={{
                        display: { xs: 'none', md: 'block' },
                        position: 'absolute',
                        left: 0,
                        top: 4,
                        bottom: 4,
                      }}
                    />
                  )}
                  <Typography variant="h4" color="primary.main" sx={{ fontSize: { xs: '1.35rem', md: '1.65rem' } }}>
                    {metric.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.label}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
