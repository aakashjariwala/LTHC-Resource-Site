import { Box, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <Container
        maxWidth="md"
        sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.25 }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          <img src="/LTHC LOGO.jpg" alt="" height="36" />
          <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>
            LTHC Homeless Services
          </Typography>
        </Link>
      </Container>
    </Box>
  )
}
