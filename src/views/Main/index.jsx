/* eslint-disable import/no-cycle */
import {
  Alert,
  AlertTitle,
  Box,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import { createContext, useContext } from 'react'
import AboutView from '../../components/About'
import RequirementAccordion from '../../components/RequirementAccordion'
import Resources from '../../components/Resources'
import Contacts from '../../components/Contacts'
import SiteData from '../../hooks/SiteData'
import Section from '../../components/Section'

const SiteDataContext = createContext()
export const useSiteDataContext = () => useContext(SiteDataContext)

function Status({ siteData, preview, pdf }) {
  if (siteData.isParsing)
    return (
      <Stack
        alignItems="center"
        spacing={2}
        sx={{ py: 10, color: 'text.secondary' }}
      >
        <CircularProgress size={32} />
        <Typography>
          {preview ? 'Reading the PDF…' : 'Loading resources…'}
        </Typography>
      </Stack>
    )
  if (siteData.error)
    return (
      <Alert severity="error" sx={{ my: 4 }}>
        {siteData.error}
        {!preview && ' Please try again in a few minutes.'}
      </Alert>
    )
  if (preview && !pdf)
    return (
      <Typography color="text.secondary" sx={{ py: 6, textAlign: 'center' }}>
        Pick a PDF above to see the site it will make.
      </Typography>
    )
  return (
    <Alert severity="warning" sx={{ my: 4 }}>
      {preview
        ? 'No sections found in this PDF. Check that it uses the <begin:section:…> tags.'
        : 'There are no resources to show yet.'}
    </Alert>
  )
}

// Staff see which tags to fix. Visitors just get the parts that could be read.
function TagProblems({ problems }) {
  return (
    <Alert severity="warning">
      <AlertTitle>Fix these tags in the PDF first</AlertTitle>
      <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
        {problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </Box>
    </Alert>
  )
}

function Main({ pdf, preview }) {
  const siteData = SiteData(preview, pdf)
  const ready = !siteData.isParsing && siteData.sectionsToShow.length > 0

  return (
    <SiteDataContext.Provider value={siteData}>
      <Container
        maxWidth="md"
        disableGutters={preview}
        sx={{ py: preview ? 0 : { xs: 3, sm: 5 } }}
      >
        {!ready ? (
          <Status siteData={siteData} preview={preview} pdf={pdf} />
        ) : (
          <Stack spacing={{ xs: 4, sm: 5 }}>
            {preview && siteData.problems.length > 0 && (
              <TagProblems problems={siteData.problems} />
            )}
            {siteData.sectionsToShow.map((section) => {
              if (section.type === 'section')
                return (
                  <Section
                    key={section.title || section.text}
                    section={section}
                  />
                )
              if (section.type === 'about')
                return <AboutView key={section.type} />
              if (section.type === 'resources')
                return <RequirementAccordion key={section.type} />
              if (section.type === 'additional resources')
                return <Resources key={section.type} />
              if (section.type === 'contacts')
                return <Contacts key={section.type} />
              return <Box key={section.type} />
            })}
          </Stack>
        )}
      </Container>
    </SiteDataContext.Provider>
  )
}

export default Main
