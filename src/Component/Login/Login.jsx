// import React from 'react';
// import style from './Login.module.css';
// import * as Yup from 'yup';
// import { useNavigate } from 'react-router-dom';
// import { useFormik } from 'formik';

// export default function Login() {

// function LoginNow(values) {
//  let users = 
//   JSON.parse(localStorage.getItem("users")) || []

//   let matchedUser = users.find(user =>
//     user.email === values.email && user.password === values.password
//   );

//   if (matchedUser) {
//     localStorage.setItem('token','userLogged');
//     localStorage.setItem('userEmail', matchedUser.email);
//     navigate('/marketing_cart');
//   }else {
//       alert('email or password not correct');
//     }
// }

//   let validationSchema = Yup.object({
//     email:Yup.string()
//         .required('Email Is Required').
//         email('In Valid Email'),
    
//         password:Yup.string()
//         .required('password Is Requird')
//         .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/, "Password must contain uppercase letter and number")
//         .min(6 , 'minmum Lenght is 6')
//   })
//   let navigate = useNavigate()
//   let formik = useFormik({
//     initialValues:{
//       email:'',
//       password:'',
//     },validationSchema
//     ,onSubmit:LoginNow
//   })
//   return<>
//   <div className={`${style.Login} container`} >
//   <h1>Login</h1>
//   <form onSubmit={formik.handleSubmit}>
//     <label htmlFor="email">Email :</label>
//   <input type="email" name="email" id="email" value={formik.values.email} 
//   onBlur={formik.handleBlur}
//   onChange={formik.handleChange}/>
//   {formik.errors.email && formik.touched.email ?
// <div className=' alert alert-danger py-2'>{formik.errors.email}</div>:''}

//  <label htmlFor="password">Password :</label>
//   <input type="password" name="password" id="password" value={formik.values.password}
//   onBlur={formik.handleBlur}
//   onChange={formik.handleChange} />
//   {formik.errors.password && formik.touched.password ?
// <div className=' alert alert-danger py-2'>{formik.errors.password}</div>:''}

// <button type="submit" className=" btn btn-primary w-100 text-center fs-4 mt-3">Submit</button>
//   </form>
//   </div>
//   </>
// }
// Component/Login/Login.js
import React, { useContext } from 'react';
import style from './Login.module.css';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import { CartContext } from '../Context/CartContext';

export default function Login() {

  const { loginUser } = useContext(CartContext);
  let navigate = useNavigate();

  function LoginNow(values) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let matchedUser = users.find(user =>
      user.email === values.email && user.password === values.password
    );

    if (matchedUser) {
      localStorage.setItem('token', 'userLogged');
      loginUser(matchedUser.email);
      navigate('/marketing_cart');
    } else {
      alert('email or password not correct');
    }
  }

  let validationSchema = Yup.object({
    email: Yup.string()
      .required('Email Is Required')
      .email('In Valid Email'),

    password: Yup.string()
      .required('password Is Requird')
      .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/, "Password must contain uppercase letter and number")
      .min(6, 'minmum Lenght is 6')
  });

  let formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema,
    onSubmit: LoginNow
  });

  return <>
    <div className={`${style.Login} container`}>
      <h1>Login</h1>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="email">Email :</label>
        <input type="email" name="email" id="email" value={formik.values.email}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange} />
        {formik.errors.email && formik.touched.email ?
          <div className='alert alert-danger py-2'>{formik.errors.email}</div> : ''}

        <label htmlFor="password">Password :</label>
        <input type="password" name="password" id="password" value={formik.values.password}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange} />
        {formik.errors.password && formik.touched.password ?
          <div className='alert alert-danger py-2'>{formik.errors.password}</div> : ''}

        <button type="submit" className="btn btn-primary w-100 text-center fs-4 mt-3">Submit</button>
      </form>
    </div>
  </>
}