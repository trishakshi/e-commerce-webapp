import { Button } from '@mui/material'
import React from 'react'
import { useDispatch } from 'react-redux'
import { logoutHandler } from '../features/auth/authAPI';
import { useNavigate } from 'react-router-dom';

const MainLayout = () => {
  const dispatch = useDispatch();
const navigate = useNavigate();

 const onLogout = () => {
    dispatch(logoutHandler())
      .unwrap()
      .then(() => {
        navigate("/");
      });
  };
  return (
    <div>
      <Button onClick={onLogout}>Logout</Button>
    </div>
  )
}

export default MainLayout