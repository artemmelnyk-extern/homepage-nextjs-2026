import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { Auth0Provider } from '@auth0/auth0-react'
import { auth0Config } from '@lib/auth0-config'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Auth0Provider
      domain={auth0Config.domain}
      clientId={auth0Config.clientId}
      authorizationParams={{
        redirect_uri: auth0Config.redirectUri,
      }}
    >
      <Component {...pageProps} />
    </Auth0Provider>
  )
}
