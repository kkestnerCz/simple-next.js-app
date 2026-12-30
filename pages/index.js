import Head from 'next/head'
import Link from 'next/link'

// custom components
import Layout from '../components/Layout'
import SimpleDialog from '../components/SimpleDialog'
import SimpleSnackbar from '../components/SimpleSnackbar'

// context
import { useTextSettings } from '../contexts/textSettingsContext'

// MUI components
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'

export default function Index() {
  const { settings } = useTextSettings()
  const { text, bold, fontSize } = settings

  return (
    <>
      <Head>
        <title>Simple Next.js App - home page</title>
        <meta name="description" content="Simple Next.js app with context and Material UI" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <h1>Main page</h1>
        <p>
          <Link href="/edit">
            <a>Link to the edit page</a>
          </Link>
        </p>
        <p>
          <Link href="/anotherPage">
            <a>Link to another page</a>
          </Link>
        </p>
        <p>
          <Link href="/pageWithBadName">
            <a>Link to /pageWithBadName</a>
          </Link>
        </p>
        <SimpleDialog />
        <SimpleSnackbar
          message={text ? `"${text}" was passed to the snackbar by props` : 'Please set a text in menu > Edit'}
        />
        <Divider sx={{ my: 3 }}>shared by context</Divider>
        {text ? (
          <Box component="p" sx={{ fontWeight: bold ? 'bold' : 'normal', fontSize }}>
            {text}
          </Box>
        ) : (
          <p>Please set a text in menu &gt; Edit</p>
        )}
      </Layout>
    </>
  )
}
