import { useState } from 'react'

// MUI
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import Slider from '@mui/material/Slider'

// context
import { useTextSettings } from '../contexts/textSettingsContext'

export default function SimpleDialog() {
  const { settings, updateSettings } = useTextSettings()
  const [fontSize, setFontSize] = useState(settings.fontSize)
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    setFontSize(settings.fontSize) // forget changes from a cancelled dialog
    setOpen(true)
  }

  const handleClose = () => setOpen(false)

  const handleUse = () => {
    updateSettings({ fontSize })
    handleClose()
  }

  return (
    <>
      <Button onClick={handleOpen}>Set font size</Button>
      <Dialog open={open} onClose={handleClose} aria-labelledby="font-size-title">
        <DialogTitle id="font-size-title">Font size</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 5 }}>
            Here you can change the font size of the text shared by context.
          </DialogContentText>
          <Slider
            value={fontSize}
            aria-labelledby="font-size-title"
            valueLabelDisplay="auto"
            min={8}
            max={66}
            onChange={(e, value) => setFontSize(value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleUse}>Use</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
