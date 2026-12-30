import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'

// MUI components
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'

// custom components
import Layout from '../components/Layout'

// context
import { useTextSettings } from '../contexts/textSettingsContext'

// icons
import SaveIcon from '@mui/icons-material/Save'
import HomeIcon from '@mui/icons-material/Home'

export default function Edit() {
  const { settings, updateSettings } = useTextSettings()

  // draft of the form, shared with other pages only after saving
  const [text, setText] = useState(settings.text)
  const [bold, setBold] = useState(settings.bold)
  const isSaved = text === settings.text && bold === settings.bold

  const handleSubmit = (event) => {
    event.preventDefault()
    updateSettings({ text, bold })
  }

  return (
    <>
      <Head>
        <title>Simple Next.js App - Edit</title>
        <meta name="description" content="Edit a text and share it with other pages by context" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <h1>Edit page</h1>
        <form onSubmit={handleSubmit}>
          <TextField
            required
            fullWidth
            id="text"
            label="Text shared by context"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <Box sx={{ textAlign: 'left' }}>
            <FormControlLabel
              control={<Switch checked={bold} onChange={(e) => setBold(e.target.checked)} />}
              label="Bold"
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-evenly' }}>
            <Button type="submit" variant="outlined" endIcon={<SaveIcon />}>
              Save to context
            </Button>
            <Link href="/" passHref>
              <Button variant="outlined" disabled={!isSaved} endIcon={<HomeIcon />}>
                See it on the home page
              </Button>
            </Link>
          </Box>
        </form>
      </Layout>
    </>
  )
}
