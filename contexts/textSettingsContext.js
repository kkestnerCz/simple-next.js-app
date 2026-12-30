import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const TextSettingsContext = createContext(null)

const initialSettings = { text: '', bold: false, fontSize: 12 }

export function TextSettingsProvider({ children }) {
  const [settings, setSettings] = useState(initialSettings)

  // changes only the given values, e.g. updateSettings({ bold: true })
  const updateSettings = useCallback((changes) => {
    setSettings((prev) => ({ ...prev, ...changes }))
  }, [])

  const value = useMemo(() => ({ settings, updateSettings }), [settings, updateSettings])

  return <TextSettingsContext.Provider value={value}>{children}</TextSettingsContext.Provider>
}

export function useTextSettings() {
  const context = useContext(TextSettingsContext)
  if (!context) throw new Error('useTextSettings must be used inside TextSettingsProvider')
  return context
}
