import { useState } from 'react'

// MUI
import Button from '@mui/material/Button'
import Snackbar from '@mui/material/Snackbar'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'

export default function SimpleSnackbar({ message }) {
  const [open, setOpen] = useState(false)

  const handleClose = (event, reason) => {
    if (reason !== 'clickaway') setOpen(false)
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open simple snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message={message}
        action={
          <IconButton size="small" aria-label="close" color="inherit" onClick={handleClose}>
            <CloseIcon fontSize="small" />
          </IconButton>
        }
      />
    </>
  )
}
