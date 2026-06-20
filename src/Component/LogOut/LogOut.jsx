// import React from 'react';
// import style from './LogOut.module.css';



// export default function LogOut() {
//   return<>
  
//   </>
// }

// Component/LogOut/LogOut.js
import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../Context/CartContext';

export default function LogOut() {

  const { logoutUser } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    logoutUser();
    navigate('/login');
  }, []);

  return (
    <div className="error p-3 text-center">
      <i className="fas fa-spinner fa-spin"></i>
    </div>
  );
}