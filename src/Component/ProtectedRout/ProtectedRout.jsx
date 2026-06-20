import React from 'react';
import { Navigate } from 'react-router-dom';
// import style from './ProtectedRout.module.css';

export default function ProtectedRout(props) {
if(localStorage.getItem('users')){
return props.children
}else{
  return <Navigate to={'/login'} />
}
  return<>
  
  </>
}
