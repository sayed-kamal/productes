// import React from 'react';
// import style from './Register.module.css';
// import { useFormik } from 'formik';
//  import * as Yup from 'yup';
// import { useNavigate } from 'react-router-dom';


// export default function Register() {


//   let navigate = useNavigate()

// function registerNow(values , setFieldError , resetForm) {

//   let users = 
//   JSON.parse(localStorage.getItem("users")) || []

//   let exists = users.find(
//     user => user.email.toLowerCase() === values.email.toLowerCase()
//   );

//   if(exists){
//     setFieldError("email", "Email already exists");
//     return ;
//   }
//  let newUser = {
//   name: values.name,
//   email: values.email,
//   password: values.password
// };
// users.push(newUser);
// localStorage.setItem(
//   'users',JSON.stringify(users)
// )

// navigate('/login')
// resetForm();
// }

//   let validationSchema = Yup.object({
//     name: Yup.string()
//     .required('Name Is Required')
//     .min(3 , 'minmum Linght 3 Latters')
//     .max(10 , 'max Linght 10 Latters'),

//     email:Yup.string()
//     .required('Email Is Required').
//     email('In Valid Email'),

//     password:Yup.string()
//     .required('password Is Requird')
//     .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/, "Password must contain uppercase letter and number")
//     .min(6 , 'minmum Lenght is 6'),

//     rePassword:Yup.string().
//     required('rePassword is Required').
//     oneOf([Yup.ref("password")],'the password and RePassword not Equal')


//   })

// let formik = useFormik({
// initialValues:{
//   name:'',
// email:'',
// password:'',
// rePassword:''
// },

  
// validationSchema,
// onSubmit:(values, { resetForm ,setFieldError }) => {
//   registerNow(values , setFieldError , resetForm);
  
// }
// })

//   return<>

// <div className={` ${style.Register} container`}>
//   <form onSubmit={formik.handleSubmit}>
//   <label htmlFor="name">Name : </label>
//   <input type="text" name="name" id="name" value={formik.values.name} 
//   onBlur={formik.handleBlur}
//   onChange={formik.handleChange}
//   />
// {formik.errors.name && formik.touched.name ?
// <div className=' alert alert-danger py-2'>{formik.errors.name}</div>:''}

//   <label htmlFor="email">Email :</label>
//   <input type="email" name="email" id="email" value={formik.values.email} 
//   onBlur={formik.handleBlur}
//   onChange={formik.handleChange}/>
//   {formik.errors.email && formik.touched.email ?
// <div className=' alert alert-danger py-2'>{formik.errors.email}</div>:''}

//   <label htmlFor="password">Password :</label>
//   <input type="password" name="password" id="password" value={formik.values.password}
//   onBlur={formik.handleBlur}
//   onChange={formik.handleChange} />
//   {formik.errors.password && formik.touched.password ?
// <div className=' alert alert-danger py-2'>{formik.errors.password}</div>:''}

//   <label htmlFor="rePassword">RePassword :</label>
//   <input type="password" name="rePassword" id="rePassword" value={formik.values.rePassword}
//   onBlur={formik.handleBlur}
//   onChange={formik.handleChange}
//   />
//   {formik.errors.rePassword && formik.touched.rePassword ?
// <div className=' alert alert-danger py-2'>{formik.errors.rePassword}</div>:''}
  
//     <button type="submit" className=" mt-3 p-2 btn btn-info rounded">Register</button>
    
//   </form>
// </div>


//   </>
// }

// Component/Register/Register.js
import React from 'react';
import style from './Register.module.css';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

export default function Register() {

  let navigate = useNavigate();

  function registerNow(values, setFieldError, resetForm) {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(
      user => user.email.toLowerCase() === values.email.toLowerCase()
    );

    if (exists) {
      setFieldError("email", "Email already exists");
      return;
    }

    let newUser = {
      name: values.name,
      email: values.email,
      password: values.password
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    navigate('/login');
    resetForm();
  }

  let validationSchema = Yup.object({
    name: Yup.string()
      .required('Name Is Required')
      .min(3, 'minmum Linght 3 Latters')
      .max(10, 'max Linght 10 Latters'),

    email: Yup.string()
      .required('Email Is Required')
      .email('In Valid Email'),

    password: Yup.string()
      .required('password Is Requird')
      .matches(/^(?=.*[A-Z])(?=.*\d).{6,}$/, "Password must contain uppercase letter and number")
      .min(6, 'minmum Lenght is 6'),

    rePassword: Yup.string()
      .required('rePassword is Required')
      .oneOf([Yup.ref("password")], 'the password and RePassword not Equal')
  });

  let formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: ''
    },
    validationSchema,
    onSubmit: (values, { resetForm, setFieldError }) => {
      registerNow(values, setFieldError, resetForm);
    }
  });

  return <>
    <div className={`${style.Register} container`}>
      <form onSubmit={formik.handleSubmit}>

        <label htmlFor="name">Name : </label>
        <input type="text" name="name" id="name" value={formik.values.name}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange} />
        {formik.errors.name && formik.touched.name ?
          <div className='alert alert-danger py-2'>{formik.errors.name}</div> : ''}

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

        <label htmlFor="rePassword">RePassword :</label>
        <input type="password" name="rePassword" id="rePassword" value={formik.values.rePassword}
          onBlur={formik.handleBlur}
          onChange={formik.handleChange} />
        {formik.errors.rePassword && formik.touched.rePassword ?
          <div className='alert alert-danger py-2'>{formik.errors.rePassword}</div> : ''}

        <button type="submit" className="mt-3 p-2 btn btn-info rounded">Register</button>
      </form>
    </div>
  </>
}