import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import UploadFileIcon from '@mui/icons-material/UploadFile'
import { useEffect, useRef, useState } from 'react'
import useFirebase, { isSampleMode } from '../../hooks/useFirebase'
import Main from '../Main'

export default function UploadPdf() {
  const { uploadPDF } = useFirebase()
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [message, setMessage] = useState(null) // { severity, text }
  const [phrase, setPhrase] = useState('')

  // Hide a success message after a few seconds. (This used to check the
  // setter instead of the state, so it ran on every render.)
  useEffect(() => {
    if (message?.severity !== 'success') return () => {}
    const timeout = setTimeout(() => setMessage(null), 5000)
    return () => clearTimeout(timeout)
  }, [message])

  const onFileChange = (e) => {
    const chosen = e.target.files[0] || null
    setMessage(null)
    if (chosen && !/\.pdf$/i.test(chosen.name)) {
      setMessage({
        severity: 'error',
        text: 'That isn’t a PDF. Pick a .pdf file.',
      })
      inputRef.current.value = ''
      setFile(null)
      return
    }
    setFile(chosen)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (isUploading) return
    if (!file) {
      setMessage({ severity: 'error', text: 'Pick a PDF first.' })
      return
    }
    // Sample mode has no passphrase to check against, so any will do.
    if (!isSampleMode && phrase !== process.env.REACT_APP_LTHC_PASS) {
      setMessage({ severity: 'error', text: 'That passphrase isn’t right.' })
      setPhrase('')
      return
    }

    setIsUploading(true)
    setMessage(null)
    try {
      await uploadPDF(file)
      setMessage({
        severity: 'success',
        text: isSampleMode
          ? 'Sample mode: nothing was uploaded. With Firebase keys, the site would now show this PDF.'
          : 'Uploaded. The site shows the new PDF the next time someone loads it.',
      })
      inputRef.current.value = ''
      setPhrase('')
      setFile(null)
    } catch (err) {
      console.log(err)
      setMessage({
        severity: 'error',
        text: 'The upload failed. Check the connection and try again.',
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, sm: 5 } }}>
      <Typography variant="h4" component="h1">
        Update the site
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        The whole site comes from one PDF. Pick the new version, check the
        preview below, then upload it with the staff passphrase.
      </Typography>

      <Paper
        variant="outlined"
        component="form"
        onSubmit={onSubmit}
        sx={{ p: { xs: 2.5, sm: 3 } }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems={{ sm: 'center' }}
        >
          <Button
            component="label"
            variant="outlined"
            startIcon={<UploadFileIcon />}
            sx={{ flex: 'none' }}
          >
            Choose PDF
            <input
              hidden
              type="file"
              accept=".pdf,application/pdf"
              onChange={onFileChange}
              ref={inputRef}
            />
          </Button>
          <Typography
            color={file ? 'text.primary' : 'text.secondary'}
            sx={{ flex: 1, minWidth: 0 }}
            noWrap
          >
            {file ? file.name : 'No file chosen'}
          </Typography>
        </Stack>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ mt: 2.5 }}
          alignItems={{ sm: 'center' }}
        >
          <TextField
            label="Passphrase"
            type="password"
            autoComplete="off"
            size="small"
            value={phrase}
            onChange={(e) => setPhrase(e.target.value.trim())}
            sx={{ flex: 1 }}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={isUploading}
            sx={{ minWidth: 120, height: 40 }}
          >
            {isUploading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              'Upload'
            )}
          </Button>
        </Stack>
        {message && (
          <Alert severity={message.severity} sx={{ mt: 2.5 }}>
            {message.text}
          </Alert>
        )}
      </Paper>

      <Typography
        variant="overline"
        component="h2"
        color="text.secondary"
        sx={{ display: 'block', mt: 5, mb: 1.5 }}
      >
        Preview
      </Typography>
      <Box
        sx={{
          border: 1,
          borderColor: 'divider',
          borderStyle: 'dashed',
          borderRadius: 4,
          p: { xs: 2, sm: 3 },
        }}
      >
        <Main preview pdf={file} />
      </Box>
    </Container>
  )
}
