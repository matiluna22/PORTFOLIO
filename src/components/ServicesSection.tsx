import type { ReactElement } from 'react';
import { Box, Card, CardContent, Container, Grid, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';
import CloudDoneOutlinedIcon from '@mui/icons-material/CloudDoneOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { SERVICES } from '../data/portfolio';
import type { ServiceItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const SERVICE_ICONS: Record<ServiceItem['iconName'], ReactElement> = {
  analytics: <AssignmentOutlinedIcon />,
  code: <CodeRoundedIcon />,
  build: <BuildOutlinedIcon />,
  email: <MarkEmailReadOutlinedIcon />,
  backup: <CloudDoneOutlinedIcon />,
};

export function ServicesSection() {
  return (
    <Box id="servicios" component="section" sx={{ py: { xs: 8, md: 11 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="// servicios integrales"
          title="Un servicio 100% personalizado de principio a fin"
          description="Cada empresa tiene procesos y necesidades distintas. Por eso acompaño cada etapa: desde el análisis de requerimientos inicial hasta el mantenimiento mensual, correos corporativos y copias de seguridad diarias."
        />

        <Grid container spacing={3}>
          {SERVICES.map((service, index) => {
            const isHighlighted = index === 0;
            return (
              <Grid item xs={12} sm={6} md={index < 2 ? 6 : 4} key={service.id}>
                <Card
                  sx={(theme) => ({
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease, border-color 0.2s ease',
                    borderColor: isHighlighted
                      ? alpha(theme.palette.primary.main, 0.45)
                      : theme.palette.surface.border,
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: theme.palette.primary.main,
                    },
                  })}
                >
                  <CardContent sx={{ p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <Box
                      sx={(theme) => ({
                        width: 48,
                        height: 48,
                        borderRadius: 2.5,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2.5,
                        color: theme.palette.primary.main,
                        backgroundColor: alpha(theme.palette.primary.main, 0.12),
                      })}
                    >
                      {SERVICE_ICONS[service.iconName]}
                    </Box>

                    <Typography variant="h5" sx={{ mb: 1.25 }}>
                      {service.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                      {service.description}
                    </Typography>

                    <Stack spacing={1} sx={{ mt: 'auto' }}>
                      {service.highlights.map((item) => (
                        <Stack direction="row" spacing={1} alignItems="flex-start" key={item}>
                          <CheckCircleOutlineRoundedIcon
                            sx={{ fontSize: 18, color: 'secondary.main', mt: '2px', flexShrink: 0 }}
                          />
                          <Typography variant="body2" color="text.primary">
                            {item}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
