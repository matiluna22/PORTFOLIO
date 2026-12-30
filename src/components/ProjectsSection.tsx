import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { PROJECTS } from '../data/portfolio';
import { MONO_FONT } from '../theme/theme';
import { SectionHeader } from './SectionHeader';
import { ScrollReveal } from './ScrollReveal';

export function ProjectsSection() {
  return (
    <Box
      id="proyectos"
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
            eyebrow="// proyectos finalizados"
            title="Sitios web entregados y finalizados"
            description="Hacé clic en la vista previa de cada proyecto para visitar el sitio web directamente. Todos cuentan con mantenimiento mensual, correcciones y backups diarios."
          />
        </ScrollReveal>

        <Grid container spacing={3.5}>
          {PROJECTS.map((project, index) => (
            <Grid item xs={12} md={6} key={project.id}>
              <ScrollReveal delay={index * 70}>
              <Card
                sx={(theme) => ({
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: theme.palette[project.accentKey].main,
                  },
                })}
              >
                {/* Browser header preview */}
                <Box
                  sx={(theme) => ({
                    px: 2.5,
                    py: 1.4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: `1px solid ${theme.palette.surface.border}`,
                    backgroundColor: alpha(
                      theme.palette[project.accentKey].main,
                      theme.palette.mode === 'dark' ? 0.12 : 0.08,
                    ),
                  })}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LanguageRoundedIcon sx={{ fontSize: 18, color: `${project.accentKey}.main` }} />
                    <Typography
                      sx={{
                        fontFamily: MONO_FONT,
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'text.primary',
                      }}
                    >
                      {project.domain}
                    </Typography>
                  </Stack>
                  <Chip
                    icon={<CheckCircleRoundedIcon sx={{ fontSize: '14px !important' }} />}
                    label={project.status}
                    size="small"
                    color={project.accentKey}
                    variant="outlined"
                    sx={{ height: 24, fontSize: '0.7rem' }}
                  />
                </Box>

                {/* Clickable website preview image */}
                <Box
                  component="a"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir sitio web ${project.domain}`}
                  sx={(theme) => ({
                    position: 'relative',
                    display: 'block',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    overflow: 'hidden',
                    backgroundColor: theme.palette.surface.code,
                    borderBottom: `1px solid ${theme.palette.surface.border}`,
                    textDecoration: 'none',
                    '&:hover .preview-img': {
                      transform: 'scale(1.04)',
                    },
                    '&:hover .preview-overlay': {
                      opacity: 1,
                    },
                  })}
                >
                  <Box
                    component="img"
                    className="preview-img"
                    src={project.previewImage}
                    alt={project.previewAlt}
                    loading="lazy"
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      display: 'block',
                      transition: 'transform 0.35s ease',
                    }}
                  />
                  <Box
                    className="preview-overlay"
                    sx={(theme) => ({
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: alpha(theme.palette.background.default, 0.58),
                      backdropFilter: 'blur(3px)',
                      opacity: 0,
                      transition: 'opacity 0.25s ease',
                    })}
                  >
                    <Chip
                      icon={<OpenInNewRoundedIcon />}
                      label={`Visitar ${project.domain}`}
                      color={project.accentKey}
                      sx={{
                        fontWeight: 600,
                        px: 1.5,
                        py: 2.2,
                        fontSize: '0.88rem',
                      }}
                    />
                  </Box>
                </Box>

                <CardContent sx={{ p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Typography
                    variant="overline"
                    sx={{ color: `${project.accentKey}.main`, mb: 0.75 }}
                  >
                    {project.category}
                  </Typography>
                  <Typography variant="h4" sx={{ mb: 1.5 }}>
                    {project.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                    {project.summary}
                  </Typography>

                  <Divider sx={{ mb: 2.5 }} />

                  <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.25 }}>
                    Alcance del servicio: {project.role}
                  </Typography>
                  <Stack spacing={1} sx={{ mb: 3 }}>
                    {project.deliverables.map((item) => (
                      <Stack direction="row" spacing={1} alignItems="center" key={item}>
                        <TaskAltRoundedIcon
                          sx={{ fontSize: 17, color: `${project.accentKey}.main`, flexShrink: 0 }}
                        />
                        <Typography variant="body2">{item}</Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
                    {project.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          fontSize: '0.72rem',
                          backgroundColor: 'surface.subtle',
                          border: '1px solid',
                          borderColor: 'surface.border',
                        }}
                      />
                    ))}
                  </Stack>

                  <Box sx={{ mt: 'auto' }}>
                    <Button
                      component="a"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      color={project.accentKey}
                      endIcon={<OpenInNewRoundedIcon fontSize="small" />}
                    >
                      Visitar {project.domain}
                    </Button>
                  </Box>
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
