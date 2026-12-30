import { useMemo, useState } from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { MethodologySection } from './components/MethodologySection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { createPortfolioTheme } from './theme/theme';
import type { ColorMode } from './types/portfolio';

export default function App() {
  const [mode, setMode] = useState<ColorMode>('dark');

  const theme = useMemo(() => createPortfolioTheme(mode), [mode]);

  const handleToggleMode = () => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar mode={mode} onToggleMode={handleToggleMode} />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <HeroSection />
          <ServicesSection />
          <ProjectsSection />
          <StackSection />
          <MethodologySection />
          <EducationSection />
          <ContactSection />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}
