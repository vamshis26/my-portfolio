import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    custom: {
      primary: string;
      secondary: string;
      background: string;
      text: string;
      accent: string;
    };
  }
  interface ThemeOptions {
    custom?: {
      primary?: string;
      secondary?: string;
      background?: string;
      text?: string;
      accent?: string;
    };
  }
}

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#64ffda',
      contrastText: '#0a192f',
    },
    secondary: {
      main: '#8892b0',
    },
    background: {
      default: '#0a192f',
      paper: '#112240',
    },
    text: {
      primary: '#ccd6f6',
      secondary: '#8892b0',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: 'clamp(40px, 8vw, 80px)',
      fontWeight: 700,
      lineHeight: 1.1,
    },
    h2: {
      fontSize: 'clamp(28px, 5vw, 60px)', 
      fontWeight: 600,
      color: '#ccd6f6',
      '&:before': {
        content: '"02. "',
        color: '#64ffda',
        marginRight: '10px',
      },
    },
    h3: {
      fontSize: 'clamp(24px, 5vw, 32px)',
      fontWeight: 600,
      color: '#ccd6f6',
    },
    body1: {
      fontSize: '18px',
      lineHeight: 1.6,
    },
  },
  custom: {
    primary: '#64ffda',
    secondary: '#112240',
    background: '#0a192f',
    text: '#ccd6f6',
    accent: '#64ffda',
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          scrollBehavior: 'smooth',
        },
        a: {
          textDecoration: 'none',
          color: 'inherit',
        },
        '::-webkit-scrollbar': {
          width: '12px',
        },
        '::-webkit-scrollbar-track': {
          background: '#0a192f',
        },
        '::-webkit-scrollbar-thumb': {
          backgroundColor: '#495670',
          border: '3px solid #0a192f',
          borderRadius: '10px',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          textTransform: 'none',
          padding: '0.75rem 1.5rem',
          fontSize: '0.875rem',
          transition: 'all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 10px 20px -10px rgba(100, 255, 218, 0.5)',
          },
        },
        contained: {
          backgroundColor: '#64ffda',
          color: '#0a192f',
          '&:hover': {
            backgroundColor: '#64ffda',
          },
        },
        outlined: {
          borderColor: '#64ffda',
          color: '#64ffda',
          '&:hover': {
            backgroundColor: 'rgba(100, 255, 218, 0.1)',
            borderColor: '#64ffda',
          },
        },
      },
    },
  },
});

export default theme;
