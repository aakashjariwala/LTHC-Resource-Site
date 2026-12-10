import { Box, Paper, Typography } from '@mui/material'

export default function SectionCard({ id, title, children }) {
  return (
    <Box component="section" id={id}>
      {title && (
        <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>
          {title}
        </Typography>
      )}
      <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 } }}>
        {children}
      </Paper>
    </Box>
  )
}
