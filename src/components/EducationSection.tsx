import { Box, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { EDUCATION } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <Box id="formacion" component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="// formación académica"
          title="Base técnica y capacitación continua"
          description="Combino la práctica diaria en proyectos reales con formación formal en programación y análisis de sistemas."
        />

        <Grid container spacing={3}>
          {EDUCATION.map((item, idx) => (
            <Grid item xs={12} md={6} key={item.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    borderColor: idx === 0 ? 'primary.main' : 'secondary.main',
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }} spacing={1}>
                    <Box
                      sx={(theme) => ({
                        width: 44,
                        height: 44,
                        borderRadius: 2.5,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: idx === 0 ? theme.palette.primary.main : theme.palette.secondary.main,
                        backgroundColor: alpha(
                          idx === 0 ? theme.palette.primary.main : theme.palette.secondary.main,
                          0.12,
                        ),
                      })}
                    >
                      <SchoolOutlinedIcon />
                    </Box>
                    <Chip
                      label={item.period}
                      size="small"
                      color={idx === 0 ? 'primary' : 'secondary'}
                      variant="outlined"
                    />
                  </Stack>

                  <Typography variant="h4" sx={{ mb: 0.5 }}>
                    {item.degree}
                  </Typography>
                  <Typography variant="subtitle1" color="primary.main" fontWeight={600} sx={{ mb: 0.25 }}>
                    {item.institution}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                    {item.location} · {item.status}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                    {item.description}
                  </Typography>

                  <Stack spacing={1} sx={{ mt: 'auto' }}>
                    {item.highlights.map((highlight) => (
                      <Stack direction="row" spacing={1} alignItems="center" key={highlight}>
                        <CheckCircleOutlineRoundedIcon
                          sx={{
                            fontSize: 17,
                            color: idx === 0 ? 'primary.main' : 'secondary.main',
                            flexShrink: 0,
                          }}
                        />
                        <Typography variant="body2">{highlight}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
