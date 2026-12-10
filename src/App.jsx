import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import {
  Box,
  Button,
  CssBaseline,
  ThemeProvider,
  Typography,
} from '@mui/material'
import Main from './views/Main'
import UploadPdf from './views/UploadPdf'
import Footer from './components/Footer'
import Header from './components/Header'
import theme from './theme'

function NotFound() {
  return (
    <Box sx={{ py: 10, textAlign: 'center' }}>
      <Typography variant="h5">This page doesn&#39;t exist</Typography>
      <Button component={Link} to="/" variant="contained" sx={{ mt: 3 }}>
        Back to resources
      </Button>
    </Box>
  )
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Box
          sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
        >
          <Header />
          <Box sx={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Main />} />
              <Route path="/upload-pdf" element={<UploadPdf />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
