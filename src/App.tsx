import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import { ThemeProvider as StyledThemeProvider } from '@emotion/react';
import theme from './theme/theme';

// Components
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

// Styles
import './App.css';

const App: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
      }}
    >
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Hero />
        <About />
        {/* <Projects /> */}
        <Contact />
      </Box>
      <Footer />
    </Box>
  );
};

const AppWrapper: React.FC = () => (
  <ThemeProvider theme={theme}>
    <StyledThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </StyledThemeProvider>
  </ThemeProvider>
);

export default AppWrapper;
