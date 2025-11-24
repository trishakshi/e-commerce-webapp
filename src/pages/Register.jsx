import { Box, Button, TextField } from '@mui/material'
import PasswordTextfield from '../components/PasswordTextfield'
import { Link } from 'react-router-dom'
import styles from '../styles/Auth.module.css'

const Register = () => {
  return (
    <Box
      component='form'
      sx={{
        minWidth: '320px',
        maxWidth: '320px',
        width: '320px',
      }}
    >
      <TextField
        name='name'
        fullWidth
        label='Name'
      />
      <TextField
        name='email'
        fullWidth
        label='Email'
      />
      <PasswordTextfield />
      <Link className={styles.termsLink}>
        By creating an account you agree with our Terms of Service, Privacy Policy,
      </Link>
      <Button
        fullWidth
      >Create account</Button>
      <Link
        to='/'
        className={styles.authLink}
      >Already have an account? Log in</Link>
    </Box>
  )
}

export default Register