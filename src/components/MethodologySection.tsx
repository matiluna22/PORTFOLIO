import { Box, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { ENGINEERING_STANDARDS, WORKFLOW_STAGES } from '../data/portfolio';
import { MONO_FONT } from '../theme/theme';
import { SectionHeader } from './SectionHeader';
import { ScrollReveal } from './ScrollReveal';

export function MethodologySection() {
  return (
    <Box
      id="metodologia"
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: 'surface.subtle',
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: 'surface.border',
      }}
    >
      <Container maxWidth="lg">
        <ScrollReveal>
          <SectionHeader
            eyebrow="// metodología de trabajo"
            title="Vibecoding con disciplina de ingeniería"
            description="Trabajo con un flujo estructurado en 5 roles (PO → UX → DBA → Dev → Guardian). Así logro la velocidad de la programación asistida por IA sin resignar arquitectura, seguridad ni documentación."
          />
        </ScrollReveal>

        <Grid container spacing={2} sx={{ mb: 5 }}>
          {WORKFLOW_STAGES.map((stage, idx) => (
            <Grid item xs={12} sm={6} md={2.4} key={stage.id}>
              <ScrollReveal delay={idx * 50}>
              <Card
                sx={{
                  height: '100%',
                  position: 'relative',
                  backgroundColor: 'background.paper',
                  transition: 'border-color 0.2s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                  },
                }}
              >
                <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                    <Typography
                      sx={{
                        fontFamily: MONO_FONT,
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: 'primary.main',
                      }}
                    >
                      {stage.step} · {stage.role}
                    </Typography>
                    {idx < WORKFLOW_STAGES.length - 1 && (
                      <ArrowForwardRoundedIcon
                        sx={{ fontSize: 15, color: 'text.secondary', display: { xs: 'none', md: 'block' } }}
                      />
                    )}
                  </Stack>

                  <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1, lineHeight: 1.3 }}>
                    {stage.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.84rem' }}>
                    {stage.description}
                  </Typography>

                  <Box sx={{ mt: 'auto' }}>
                    <Chip
                      label={stage.artifact}
                      size="small"
                      sx={(theme) => ({
                        fontSize: '0.68rem',
                        height: 22,
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                      })}
                    />
                  </Box>
                </CardContent>
              </Card>
              </ScrollReveal>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={2.5}>
          {ENGINEERING_STANDARDS.map((standard, idx) => (
            <Grid item xs={12} sm={6} key={standard.title}>
              <ScrollReveal delay={idx * 55}>
              <Card
                sx={{
                  height: '100%',
                  backgroundColor: 'background.paper',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    borderColor: 'secondary.main',
                  },
                  '&:hover .std-icon': {
                    transform: 'scale(1.18) rotate(-8deg)',
                  },
                }}
              >
                <CardContent sx={{ p: 2.8 }}>
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <ShieldOutlinedIcon
                      className="std-icon"
                      sx={{
                        color: 'secondary.main',
                        mt: '2px',
                        flexShrink: 0,
                        transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    />
                    <Box>
                      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 0.5 }}>
                        {standard.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {standard.detail}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
              </ScrollReveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
