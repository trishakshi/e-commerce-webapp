import { Alert, Box, Button, Snackbar, TextField } from '@mui/material'
import PasswordTextfield from '../components/PasswordTextfield'
import { Link, useNavigate } from 'react-router-dom'
import styles from '../styles/Auth.module.css'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { getAuthenticateUserHandler, loginHandler } from '../features/auth/authAPI'

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [payload, setPayload] = useState({
    email: '',
    password: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false); // 🔹 snackbar state

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPayload(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const onLogin = async (e) => {
    e.preventDefault();
    dispatch(loginHandler(payload))
      .unwrap()
      .then((res) => {
        dispatch(getAuthenticateUserHandler())
       
        const role = res.data.role;
        if (role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          
          navigate('/products')
        }
      })
      .catch(error => {
        const msg = error.response?.data?.message || 'Something went wrong';
        setErrorMsg(msg);
        setOpenSnackbar(true);
      })
  }

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
  };

  return (
    <Box
      component='form'
      onSubmit={onLogin}
      sx={{
        minWidth: '320px',
        maxWidth: '320px',
        width: '320px',
      }}
    >
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity='error' variant='filled' onClose={handleCloseSnackbar}>{errorMsg}</Alert>
      </Snackbar>
      <TextField
        name='email'
        onChange={handleChange}
        value={payload.email}
        fullWidth
        label='Email'
      />
      <PasswordTextfield
        onChange={handleChange}
        value={payload.password}
      />
      <Link className={styles.forgotPasswordLink}>Forgot Password?</Link>
      <Button
        fullWidth
        type='submit'
      >Login</Button>
      <Link
        to='/register'
        className={styles.authLink}
      >Don't have an account? Sign up</Link>
    </Box>
  )
}

export default Login