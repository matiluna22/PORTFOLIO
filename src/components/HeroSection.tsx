import { Box, Button, Chip, Container, Divider, Grid, Paper, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import { BRAND, HERO_METRICS } from '../data/portfolio';
import { MONO_FONT } from '../theme/theme';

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
                  label={BRAND.role}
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
                p: { xs: 3, sm: 3.5 },
                borderRadius: 4,
                textAlign: 'center',
                backgroundColor: theme.palette.background.paper,
                border: `1px solid ${alpha(theme.palette.primary.main, 0.28)}`,
                boxShadow:
                  theme.palette.mode === 'dark'
                    ? `0 24px 60px ${alpha('#000000', 0.45)}, 0 0 40px ${alpha(theme.palette.primary.main, 0.12)}`
                    : `0 20px 50px ${alpha('#0F172A', 0.12)}`,
              })}
            >
              <Box
                sx={(theme) => ({
                  width: { xs: 210, sm: 250 },
                  height: { xs: 210, sm: 250 },
                  mx: 'auto',
                  mb: 2.5,
                  borderRadius: 3.5,
                  p: 0.6,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                })}
              >
                <Box
                  component="img"
                  src={BRAND.avatarImage}
                  alt={`Logo y retrato de ${BRAND.ownerName}`}
                  sx={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    borderRadius: 3,
                  }}
                />
              </Box>

              <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.02em', mb: 0.75 }}>
                {BRAND.ownerName}
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ maxWidth: 320, mx: 'auto', mb: 2, fontSize: '0.95rem', lineHeight: 1.55 }}
              >
                {BRAND.ownerBio}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: MONO_FONT,
                  color: 'primary.main',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                }}
              >
                {BRAND.name}
              </Typography>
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
