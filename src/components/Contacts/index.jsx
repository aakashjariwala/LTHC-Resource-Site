/* eslint-disable import/no-cycle */
import { Box, Button, Grid, Paper, Typography } from '@mui/material'
import PhoneIcon from '@mui/icons-material/Phone'
import { useSiteDataContext } from '../../views/Main'

// Local numbers in the PDF are often written without the area code.
const telLink = (phone) => {
  const digits = phone.replace(/\D/g, '')
  return `tel:${digits.length === 7 ? '765' : ''}${digits}`
}

export default function Contacts() {
  const { contactsText } = useSiteDataContext()

  return (
    <Box component="section" id="contacts">
      <Typography variant="h5" component="h2" sx={{ mb: 0.5 }}>
        Landlord contacts
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Landlords who work with LTHC. Tap a number to call.
      </Typography>
      <Grid container spacing={2}>
        {Object.entries(contactsText).map(([contactType, contacts]) => (
          <Grid item xs={12} sm={6} key={contactType}>
            <Paper
              variant="outlined"
              sx={{ height: '100%', overflow: 'hidden' }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  px: 2.5,
                  py: 1.5,
                  bgcolor: '#EEF3FA',
                  color: 'primary.main',
                  borderBottom: 1,
                  borderColor: 'divider',
                }}
              >
                {contactType}
              </Typography>
              {contacts.map(({ name, phone, description }, i) => (
                <Box
                  key={`${name}${phone}`}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    px: 2.5,
                    py: 1.75,
                    borderTop: i === 0 ? 0 : 1,
                    borderColor: 'divider',
                  }}
                >
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      sx={{ fontWeight: 600 }}
                      dangerouslySetInnerHTML={{ __html: name }}
                    />
                    {description && (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        dangerouslySetInnerHTML={{ __html: description }}
                      />
                    )}
                  </Box>
                  {phone && (
                    <Button
                      href={telLink(phone)}
                      variant="outlined"
                      size="small"
                      startIcon={<PhoneIcon fontSize="small" />}
                      sx={{
                        flex: 'none',
                        borderRadius: 99,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {phone}
                    </Button>
                  )}
                </Box>
              ))}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
