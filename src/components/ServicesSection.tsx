import type { ReactElement } from 'react';
import { Box, Card, CardContent, Container, Grid, Stack, Typography } from '@mui/material';
import { alpha, keyframes } from '@mui/material/styles';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';
import CloudDoneOutlinedIcon from '@mui/icons-material/CloudDoneOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { SERVICES } from '../data/portfolio';
import type { ServiceItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';
import { ScrollReveal } from './ScrollReveal';

const iconPopIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.55) rotate(-14deg);
  }
  70% {
    opacity: 1;
    transform: scale(1.1) rotate(4deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
`;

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
        <ScrollReveal>
          <SectionHeader
            eyebrow="// servicios integrales"
            title="Un servicio 100% personalizado de principio a fin"
            description="Cada empresa tiene procesos y necesidades distintas. Por eso acompaño cada etapa: desde el análisis de requerimientos inicial hasta el mantenimiento mensual, correos corporativos y copias de seguridad diarias."
          />
        </ScrollReveal>

        <Grid container spacing={3}>
          {SERVICES.map((service, index) => {
            const isHighlighted = index === 0;
            const accentKey = index % 2 === 0 ? 'primary' : 'secondary';
            return (
              <Grid item xs={12} sm={6} md={index < 2 ? 6 : 4} key={service.id}>
                <ScrollReveal delay={index * 55}>
                  <Card
                    sx={(theme) => ({
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease',
                      borderColor: isHighlighted
                        ? alpha(theme.palette.primary.main, 0.5)
                        : theme.palette.surface.border,
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        borderColor: theme.palette[accentKey].main,
                        boxShadow: `0 14px 32px ${alpha(theme.palette[accentKey].main, 0.14)}`,
                      },
                      '&:hover .service-icon-box': {
                        transform: 'scale(1.12) rotate(-6deg)',
                        backgroundColor: alpha(theme.palette[accentKey].main, 0.22),
                        boxShadow: `0 0 18px ${alpha(theme.palette[accentKey].main, 0.35)}`,
                      },
                      '&:hover .service-icon-box svg': {
                        transform: 'scale(1.12) rotate(6deg)',
                      },
                    })}
                  >
                    <CardContent sx={{ p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <Box
                        className="service-icon-box"
                        sx={(theme) => ({
                          width: 50,
                          height: 50,
                          borderRadius: 2.5,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mb: 2.5,
                          color: theme.palette[accentKey].main,
                          backgroundColor: alpha(theme.palette[accentKey].main, 0.13),
                          border: `1px solid ${alpha(theme.palette[accentKey].main, 0.26)}`,
                          animation: `${iconPopIn} 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 65}ms both`,
                          transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.25s ease, box-shadow 0.25s ease',
                          '& svg': {
                            transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
                          },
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
                              sx={{
                                fontSize: 18,
                                color: accentKey === 'primary' ? 'secondary.main' : 'primary.main',
                                mt: '2px',
                                flexShrink: 0,
                              }}
                            />
                            <Typography variant="body2" color="text.primary">
                              {item}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
