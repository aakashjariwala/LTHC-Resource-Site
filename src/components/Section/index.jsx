import { Box } from '@mui/material'
import SectionCard from '../SectionCard'

function Section({ section }) {
  return (
    <SectionCard title={section?.title}>
      <Box
        sx={{ lineHeight: 1.65 }}
        dangerouslySetInnerHTML={{ __html: section.text }}
      />
    </SectionCard>
  )
}

export default Section
