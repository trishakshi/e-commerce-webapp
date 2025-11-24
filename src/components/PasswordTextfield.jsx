import { Visibility, VisibilityOff } from '@mui/icons-material';
import { IconButton, InputAdornment, TextField } from '@mui/material'
import { useState } from 'react'

const PasswordTextfield = ({ onChange, value }) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleToggle = () => {
        setShowPassword((prev) => !prev);
    }

    return (
        <TextField
            name='password'
            onChange={onChange}
            value={value}
            label='Password'
            fullWidth
            type={showPassword ? 'text' : 'password'}
            sx={{
                marginBottom: '16px'
            }}
            InputProps={{
                endAdornment: (
                    <InputAdornment position='end'>
                        <IconButton onClick={handleToggle} edge='end' sx={{
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    paddingRight: '16px !important'
                                }
                            },
                            '&:hover': {
                                backgroundColor: 'unset'
                            },
                            '&:focus, &:focus-visible': {
                                outline: 'none'
                            },
                            '& svg': {
                                fontSize: '17px'
                            }
                        }}>
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                    </InputAdornment>
                )
            }}
        />
    )
}

export default PasswordTextfield