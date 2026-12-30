import { Box, Button, Card, CardContent, Container, Grid, Paper, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import { CONTACT_LINKS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { ScrollReveal } from './ScrollReveal';

function getContactIcon(id: string) {
  if (id === 'email') return <MailOutlineRoundedIcon />;
  if (id === 'whatsapp') return <WhatsAppIcon />;
  if (id === 'github') return <CodeRoundedIcon />;
  return <WorkOutlineRoundedIcon />;
}

export function ContactSection() {
  return (
    <Box
      id="contacto"
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: 'surface.subtle',
        borderTop: '1px solid',
        borderColor: 'surface.border',
      }}
    >
      <Container maxWidth="lg">
        <ScrollReveal>
        <Paper
          elevation={0}
          sx={(theme) => ({
            p: { xs: 3, sm: 5, md: 6 },
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
            backgroundColor: theme.palette.background.paper,
            backgroundImage: `radial-gradient(circle at 92% 10%, ${alpha(
              theme.palette.primary.main,
              theme.palette.mode === 'dark' ? 0.14 : 0.08,
            )}, transparent 45%)`,
          })}
        >
          <SectionHeader
            eyebrow="// contacto"
            title="¿Listos para construir o mejorar su proyecto web?"
            description="Disponible para sumarme a equipos de desarrollo o acompañar a empresas con soluciones web a medida, análisis de requerimientos y soporte técnico mensual."
          />

          <Grid container spacing={2.5} sx={{ mb: 4 }}>
            {CONTACT_LINKS.map((contact) => (
              <Grid item xs={12} sm={6} md={3} key={contact.id}>
                <Card
                  sx={{
                    height: '100%',
                    backgroundColor: 'surface.subtle',
                    transition: 'border-color 0.2s ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1 }}>
                      <Box sx={{ color: 'primary.main', display: 'flex' }}>{getContactIcon(contact.id)}</Box>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {contact.label}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{ mb: 0.75, wordBreak: 'break-word' }}
                    >
                      {contact.value}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
                      {contact.note}
                    </Typography>
                    <Button
                      component="a"
                      href={contact.href}
                      target={contact.id === 'email' ? undefined : '_blank'}
                      rel={contact.id === 'email' ? undefined : 'noopener noreferrer'}
                      size="small"
                      endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                      sx={{ px: 0 }}
                    >
                      Abrir
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'stretch', sm: 'center' }}>
            <Button
              component="a"
              href={CONTACT_LINKS[0].href}
              variant="contained"
              size="large"
              startIcon={<MailOutlineRoundedIcon />}
            >
              Solicitar análisis de requerimientos
            </Button>
            <Button
              href="#proyectos"
              variant="outlined"
              size="large"
              color="inherit"
              sx={{ borderColor: 'surface.border' }}
            >
              Revisar proyectos publicados
            </Button>
          </Stack>
        </Paper>
        </ScrollReveal>
      </Container>
    </Box>
  );
}
