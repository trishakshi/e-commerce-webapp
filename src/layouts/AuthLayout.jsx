import { Stack } from '@mui/material'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
    return (
        <Stack
            alignItems="center"
            justifyContent="center"
            sx={(theme) => ({
                height: '100vh',
                backgroundColor: theme.palette.background.paper
            })}
        >
            <Outlet />
        </Stack>
    )
}

export default AuthLayout