// theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    primary: {
      main: '#FFBDBD', // your pinkish red
    },
    text: {
      primary: '#ffffff',
    },
  },
  typography: {
    fontFamily: "'Nunito', 'Segoe UI Rounded', 'SF Pro Rounded', sans-serif",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#121212',
          color: '#ffffff',
        },
        a: {
          color: '#FFBDBD',
          textDecoration: 'none',
          '&:hover': {
            color: '#ffcccc',
          },
        },
        // 💥 fix for autofill blue background
        'input:-webkit-autofill, input:-webkit-autofill:hover, input:-webkit-autofill:focus, input:-webkit-autofill:active': {
          WebkitBoxShadow: '0 0 0 1000px #1e1e1e inset !important',
          WebkitTextFillColor: '#ffffff !important',
          caretColor: '#FFBDBD !important',
          borderRadius: 'inherit',
          transition: 'background-color 5000s ease-in-out 0s',
        },
      },
    },
  },
});

export default theme;
