import { useEffect, useState } from 'react'
import axios from 'axios'
import { convertDataURIToBinary, pdfAsArray } from './parsePdf'
import parseSite from './parseSite'
import useFirebase from './useFirebase'

const emptySite = parseSite('')

export default function SiteData(preview, pdf) {
  const { getPDFUrl } = useFirebase()
  const [site, setSite] = useState(emptySite)
  // The public page starts out loading; the upload preview waits for a file.
  const [isParsing, setIsParsing] = useState(!preview)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fail = (message) => (err) => {
      if (err) console.log(err)
      setError(message)
      setIsParsing(false)
    }
    const readPdf = (file, message) => {
      const fileReader = new FileReader()
      fileReader.onloadend = async (event) => {
        try {
          const array = convertDataURIToBinary(event.target.result)
          setSite(parseSite(await pdfAsArray(array)))
          setIsParsing(false)
        } catch (err) {
          fail(message)(err)
        }
      }
      fileReader.onerror = fail(message)
      fileReader.readAsDataURL(file)
    }

    if (preview) {
      setSite(emptySite)
      setError(null)
      if (!pdf) {
        setIsParsing(false)
        return
      }
      setIsParsing(true)
      readPdf(pdf, "That file couldn't be read as a PDF.")
      return
    }

    const loadFailed = "The resources couldn't be loaded right now."
    getPDFUrl()
      .then((url) => {
        if (!url) return
        axios
          .get(url, { responseType: 'blob' })
          .then((res) => readPdf(new File([res.data], 'temp.pdf'), loadFailed))
          .catch(fail(loadFailed))
      })
      .catch(fail(loadFailed))
  }, [preview, pdf, getPDFUrl])

  return { ...site, isParsing, error }
}
