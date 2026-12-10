import { createTheme } from '@mui/material'

// LTHC's own blue, on a light page: most visitors are on a phone, often outdoors.
export const LTHC_BLUE = '#2F579B'

const theme = createTheme({
  palette: {
    primary: { main: LTHC_BLUE },
    background: { default: '#F5F7FB', paper: '#FFFFFF' },
    text: { primary: '#1B2433', secondary: '#5B6577' },
    divider: '#E3E8F0',
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, "Helvetica Neue", Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 600 },
    h4: { fontWeight: 750, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 700 },
  },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { outlined: { borderColor: '#E3E8F0' } },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0 },
      styleOverrides: {
        root: {
          border: '1px solid #E3E8F0',
          '&:not(:last-of-type)': { borderBottom: 0 },
          '&:first-of-type': {
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
          },
          '&:last-of-type': {
            borderBottomLeftRadius: 12,
            borderBottomRightRadius: 12,
          },
          '&::before': { display: 'none' },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: { root: { minHeight: 60, padding: '0 20px' } },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: { padding: '0 20px 20px', lineHeight: 1.65, color: '#1B2433' },
      },
    },
  },
})

export default theme
