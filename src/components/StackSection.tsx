import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import { COMPLEMENTARY_STACK, TECH_BENEFITS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ScrollReveal } from './ScrollReveal';

export function StackSection() {
  return (
    <Box id="stack" component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <ScrollReveal>
          <SectionHeader
            eyebrow="// tecnología con propósito"
            title="Por qué usamos TypeScript + React + MUI"
            description="No elegimos herramientas por moda. Esta combinación ofrece estabilidad, velocidad de carga, diseño profesional y costos de mantenimiento bajos para cualquier empresa."
          />
        </ScrollReveal>

        <Grid container spacing={3}>
          {TECH_BENEFITS.map((tech, index) => (
            <Grid item xs={12} md={4} key={tech.id}>
              <ScrollReveal delay={index * 60}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: 'primary.main',
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Chip label={tech.badge} size="small" color="primary" variant="outlined" />
                  </Stack>

                  <Typography variant="h4" sx={{ mb: 0.5 }}>
                    {tech.name}
                  </Typography>
                  <Typography variant="body2" color="primary.main" fontWeight={600} sx={{ mb: 2 }}>
                    {tech.subtitle}
                  </Typography>

                  <Typography variant="overline" color="text.secondary" sx={{ mb: 0.5 }}>
                    ¿Qué significa?
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                    {tech.whatItIs}
                  </Typography>

                  <Typography variant="overline" color="text.secondary" sx={{ mb: 1 }}>
                    Beneficios clave
                  </Typography>
                  <Stack spacing={1.1} sx={{ mb: 3 }}>
                    {tech.benefits.map((benefit) => (
                      <Stack direction="row" spacing={1} alignItems="flex-start" key={benefit}>
                        <CheckRoundedIcon
                          sx={{ fontSize: 18, color: 'secondary.main', mt: '2px', flexShrink: 0 }}
                        />
                        <Typography variant="body2">{benefit}</Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Box
                    sx={(theme) => ({
                      mt: 'auto',
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: alpha(theme.palette.secondary.main, 0.08),
                      border: `1px solid ${alpha(theme.palette.secondary.main, 0.24)}`,
                    })}
                  >
                    <Stack direction="row" spacing={1} alignItems="flex-start">
                      <TrendingUpRoundedIcon sx={{ fontSize: 18, color: 'secondary.main', mt: '2px', flexShrink: 0 }} />
                      <Typography variant="caption" sx={{ fontSize: '0.82rem', lineHeight: 1.5, color: 'text.primary' }}>
                        <strong>Impacto en negocio:</strong> {tech.businessImpact}
                      </Typography>
                    </Stack>
                  </Box>
                </CardContent>
              </Card>
              </ScrollReveal>
            </Grid>
          ))}
        </Grid>

        <ScrollReveal delay={80}>
        <Paper
          elevation={0}
          sx={{
            mt: 4,
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'surface.border',
            backgroundColor: 'surface.subtle',
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2.5}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <LayersOutlinedIcon color="primary" />
              <Box>
                <Typography variant="subtitle1" fontWeight={700}>
                  Ecosistema complementario
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Arquitectura preparada para escalar de un sitio institucional a un producto completo.
                </Typography>
              </Box>
            </Stack>

            <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ maxWidth: { md: 560 } }}>
              {COMPLEMENTARY_STACK.map((tool) => (
                <Chip
                  key={tool}
                  label={tool}
                  size="small"
                  sx={{
                    backgroundColor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'surface.border',
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </Paper>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
