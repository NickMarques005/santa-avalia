// src/mui/theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7B2629', // vinho
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#EDB3B3',
    },
    background: {
      default: '#f8f8f8',
      paper: '#ffffff',
    },
    text: {
      primary: '#333333',
      secondary: '#6c757d',
    },
    error: {
      main: '#dc3545',
    },
    success: {
      main: '#28a745',
    },
    warning: {
      main: '#ffc107',
    },
    info: {
      main: '#28478f',
    },
  },
  typography: {
    fontFamily: `'Inter', sans-serif`,
    h1: {
      fontFamily: `'Poppins', sans-serif`,
      fontWeight: 700,
    },
    h2: {
      fontFamily: `'Poppins', sans-serif`,
      fontWeight: 600,
    },
    h3: {
      fontFamily: `'Poppins', sans-serif`,
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
            opacity: 0.9,
          },
        },
        containedPrimary: {
          backgroundColor: '#7B2629',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
          },
        },
      },
    },
  },
});

export default theme;