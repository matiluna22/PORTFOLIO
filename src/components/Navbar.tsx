import { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { BRAND, NAV_ITEMS } from '../data/portfolio';
import { MONO_FONT } from '../theme/theme';
import type { ColorMode } from '../types/portfolio';
import { HollowMaskLogo } from './HollowMaskLogo';

interface NavbarProps {
  mode: ColorMode;
  onToggleMode: () => void;
}

export function Navbar({ mode, onToggleMode }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        color="transparent"
        sx={(theme) => ({
          backdropFilter: 'blur(14px)',
          backgroundColor: alpha(theme.palette.background.default, 0.82),
          borderBottom: `1px solid ${theme.palette.surface.border}`,
        })}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 78, justifyContent: 'space-between' }}>
            <Box
              component="a"
              href="#inicio"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.4,
                textDecoration: 'none',
                color: 'text.primary',
                '&:hover .brand-mask': {
                  transform: 'scale(1.08) rotate(-5deg)',
                },
              }}
            >
              <Box className="brand-mask" sx={{ transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                <HollowMaskLogo size={46} />
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.04 }}>
                <Typography
                  component="span"
                  sx={(theme) => ({
                    fontWeight: 800,
                    fontSize: { xs: '1.38rem', sm: '1.62rem' },
                    letterSpacing: '-0.03em',
                    textTransform: 'uppercase',
                    background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  })}
                >
                  {BRAND.shortMark}
                </Typography>
                <Typography
                  component="span"
                  sx={{
                    fontFamily: MONO_FONT,
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    color: 'text.secondary',
                    letterSpacing: '0.04em',
                  }}
                >
                  {BRAND.tagline}
                </Typography>
              </Box>
            </Box>

            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {NAV_ITEMS.map((item) => (
                <Button
                  key={item.href}
                  href={item.href}
                  color="inherit"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.9rem',
                    px: 1.5,
                    '&:hover': {
                      color: 'text.primary',
                      backgroundColor: 'surface.glow',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <Tooltip title={mode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}>
                <IconButton onClick={onToggleMode} aria-label="Cambiar tema de color" sx={{ ml: 0.5 }}>
                  {mode === 'dark' ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
                </IconButton>
              </Tooltip>
              <Button href="#contacto" variant="contained" size="small" sx={{ ml: 1 }}>
                Hablemos
              </Button>
            </Stack>

            <Stack direction="row" spacing={0.5} alignItems="center" sx={{ display: { xs: 'flex', md: 'none' } }}>
              <IconButton onClick={onToggleMode} aria-label="Cambiar tema de color">
                {mode === 'dark' ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
              </IconButton>
              <IconButton onClick={() => setDrawerOpen(true)} aria-label="Abrir menú">
                <MenuIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280, p: 2, backgroundColor: 'background.paper' } }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2, px: 1 }}>
          <Typography variant="subtitle1" fontWeight={700}>
            {BRAND.name}
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} aria-label="Cerrar menú">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
        <List>
          {NAV_ITEMS.map((item) => (
            <ListItemButton
              key={item.href}
              component="a"
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: 2 }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
        <Button
          href="#contacto"
          variant="contained"
          fullWidth
          onClick={() => setDrawerOpen(false)}
          sx={{ mt: 2 }}
        >
          Hablemos
        </Button>
      </Drawer>
    </>
  );
}
