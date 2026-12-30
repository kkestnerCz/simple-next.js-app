import { TextSettingsProvider } from './textSettingsContext'

// here you can add more providers
export default function AppProviders({ children }) {
  return <TextSettingsProvider>{children}</TextSettingsProvider>
}
