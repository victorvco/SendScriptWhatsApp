"use client";

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#605DEC',
    },
    secondary: {
      main: '#00D4FF',
    },
    background: {
      default: '#F5F6FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1C1D21',
      secondary: '#6F7073',
    },
    divider: '#EAEFF6',
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    h1: {
      fontWeight: 800,
      letterSpacing: '0.025em',
    },
    h2: {
      fontWeight: 800,
      letterSpacing: '0.025em',
    },
    h3: {
      fontWeight: 800,
      letterSpacing: '0.025em',
    },
    h4: {
      fontWeight: 800,
      letterSpacing: '0.025em',
    },
    h5: {
      fontWeight: 800,
      letterSpacing: '0.025em',
    },
    h6: {
      fontWeight: 800,
      letterSpacing: '0.025em',
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 24px',
          boxShadow: 'none',
          textTransform: 'uppercase',
          fontWeight: 700,
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(96, 93, 236, 0.2)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: '0px 8px 24px rgba(28, 29, 33, 0.04)',
          border: '1px solid #EAEFF6',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Remove elevation overlay in light mode
        },
      },
    },
  },
});

export default theme;
