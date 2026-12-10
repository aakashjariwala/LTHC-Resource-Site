import { Box, Container, Link, Stack, Typography } from '@mui/material'

const linkSx = {
  color: '#1A8F0E',
  fontWeight: 600,
  textDecoration: 'none',
  '&:hover': { textDecoration: 'underline' },
}

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        mt: 6,
      }}
    >
      <Container
        maxWidth="md"
        sx={{
          py: 2.5,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          sx={{ flex: 1 }}
        >
          <a href="https://htfpurdue.org" target="_blank" rel="noreferrer">
            <img
              alt="Hack the Future logo"
              src="/htf-logo.png"
              width="32"
              style={{ display: 'block' }}
            />
          </a>
          <Typography variant="body2" color="text.secondary">
            Website developed by{' '}
            <Link
              href="https://htfpurdue.org"
              target="_blank"
              rel="noreferrer"
              sx={linkSx}
            >
              Hack the Future
            </Link>
            , a club at Purdue University.
          </Typography>
        </Stack>
        <Stack direction="row" spacing={2.5} className="htf-links">
          <Link variant="body2" href="mailto:htfpurdue@gmail.com" sx={linkSx}>
            htfpurdue@gmail.com
          </Link>
          <Link
            variant="body2"
            href="https://www.instagram.com/hackthefuturepurdue/"
            target="_blank"
            rel="noreferrer"
            sx={linkSx}
          >
            Instagram
          </Link>
        </Stack>
      </Container>
    </Box>
  )
}
