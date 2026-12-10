import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
// eslint-disable-next-line import/no-cycle
import { useSiteDataContext } from '../../views/Main'

export default function RequirementAccordion() {
  const { resourcesText } = useSiteDataContext()
  return (
    <Box component="section" id="resources">
      <Typography variant="h5" component="h2" sx={{ mb: 0.5 }}>
        Who qualifies, and for what
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Open the one that fits you to see the requirements and services.
      </Typography>
      <Box>
        {resourcesText.map(({ tag, text }) => (
          <Accordion key={tag}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{ fontWeight: 650 }}>{tag}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box dangerouslySetInnerHTML={{ __html: text }} />
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  )
}
