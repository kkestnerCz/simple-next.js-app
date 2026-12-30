import { useState } from 'react'
import Link from 'next/link'

// MUI
import IconButton from '@mui/material/IconButton'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'

// Icons
import MenuIcon from '@mui/icons-material/Menu'

const links = [
  { href: '/', label: 'Home page' },
  { href: '/edit', label: 'Edit' },
  { href: '/anotherPage', label: 'Another page' },
  { href: '/pageWithBadName', label: 'Page with bad name' },
]

export default function CustomMenu() {
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleClose = () => setAnchorEl(null)

  return (
    <>
      <IconButton
        id="menu-button"
        color="inherit"
        aria-label="Menu"
        aria-controls={open ? 'main-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        <MenuIcon />
      </IconButton>
      <Menu
        id="main-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{ 'aria-labelledby': 'menu-button' }}
      >
        {links.map(({ href, label }) => (
          <Link key={href} href={href} passHref>
            <MenuItem component="a" onClick={handleClose}>
              {label}
            </MenuItem>
          </Link>
        ))}
      </Menu>
    </>
  )
}
