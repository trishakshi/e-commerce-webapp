import { Paper, Stack } from '@mui/material'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import AppHeader from '../components/AppHeader'

const AdminLayout = () => {
  return (
    <Stack
      direction='row'
      sx={(theme) =>
      ({
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default
      })}
    >
      <Sidebar />
      <Paper sx={{ backgroundColor: 'unset', flex: 1, borderRadius: 0, boxShadow: 'unset' }}>
        <AppHeader />
        <Outlet />
      </Paper>
    </Stack>
  )
}

export default AdminLayout