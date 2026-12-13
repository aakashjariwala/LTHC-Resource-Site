import { Box, Typography } from '@mui/material'
// eslint-disable-next-line import/no-cycle
import { useSiteDataContext } from '../../views/Main'

function About() {
  const { aboutText } = useSiteDataContext()

  return (
    <Box
      component="section"
      id="about"
      sx={{
        borderRadius: 4,
        p: { xs: 3, sm: 5 },
        color: '#fff',
        background: 'linear-gradient(135deg, #2F579B 0%, #234478 100%)',
      }}
    >
      <Box
        sx={{
          display: 'inline-flex',
          overflow: 'hidden',
          bgcolor: '#fff',
          borderRadius: 3,
          p: 1.25,
          mb: 2.5,
        }}
      >
        <img
          src="/LTHC LOGO.jpg"
          alt="LTHC Homeless Services logo"
          height="56"
        />
      </Box>
      <Typography variant="h4" component="h1" sx={{ mb: 1.5 }}>
        Homeless Services in Tippecanoe County
      </Typography>
      <Typography
        component="div"
        sx={{
          fontSize: { xs: 16, sm: 17 },
          lineHeight: 1.65,
          opacity: 0.95,
          maxWidth: 680,
          '& a': { color: '#fff', fontWeight: 700 },
        }}
        dangerouslySetInnerHTML={{ __html: aboutText }}
      />
    </Box>
  )
}

export default About
