import { Box, Typography } from '@mui/material'
// eslint-disable-next-line import/no-cycle
import { useSiteDataContext } from '../../views/Main'
import SectionCard from '../SectionCard'

export default function Resources() {
  const { additionalResourcesText } = useSiteDataContext()
  return (
    <SectionCard id="additional-resources" title="Additional resources">
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {additionalResourcesText.map((resource, i) => (
          <Box
            component="li"
            // The list comes straight from the PDF and never reorders.
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            sx={{
              py: 1.5,
              borderTop: i === 0 ? 0 : 1,
              borderColor: 'divider',
              '&:first-of-type': { pt: 0 },
              '&:last-of-type': { pb: 0 },
            }}
          >
            <Typography
              sx={{ lineHeight: 1.6 }}
              dangerouslySetInnerHTML={{ __html: resource }}
            />
          </Box>
        ))}
      </Box>
    </SectionCard>
  )
}
