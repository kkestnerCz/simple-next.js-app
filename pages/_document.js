import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
        <Head>
        <meta charSet="utf-8" />
        <link
            rel="stylesheet"
            type="text/css"
            href="https://fonts.googleapis.com/css?family=Roboto:300,400,700&display=swap"
        />
        </Head>
        <body>
            <Main />
            <NextScript />
        </body>
        </Html>
  )
}
