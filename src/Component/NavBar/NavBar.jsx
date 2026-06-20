// import React from 'react';
// import style from './NavBar.module.css';
// import { Link } from 'react-router-dom';

// export default function NavBar() {
//   return<>
  
//   <div className="container-fluid fixed-top bg-body-tertiary p-3">

    
//     <div className="d-flex align-items-center justify-content-between">
//       <ul className="list-unstyled d-flex gap-3 flex-wrap">
//         <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'marketing_cart'} >Marketing_cart 
//             <i className ="fa-solid fa-cart-shopping text-success"></i> </Link>
//         </li>
//         <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'home'} >Home</Link>
//         </li>
//          <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'about'} >About</Link>
//         </li>
//          <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'products'} >Products</Link>
//         </li>
//          <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'cards'} >Cards</Link>
//         </li>
//         </ul>
//         <ul className="list-unstyled d-flex gap-3 flex-wrap">
//          <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'login'} >Login</Link>
//         </li>
//          <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'register'} >Register</Link>
//         </li>  <li className="nav-item">
//           <Link className="nav-link active" aria-current="page" to={'logout'} >LogOut</Link>
//         </li>
        
        
        
//       </ul>
//     </div>
//   </div>

//   </>
// }

// Component/NavBar/NavBar.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function NavBar() {
  return <>
    <div className="container-fluid fixed-top bg-body-tertiary p-3">
      <div className="d-flex align-items-center justify-content-between">
        <ul className="list-unstyled d-flex gap-3 flex-wrap">
          <li className="nav-item">
            <Link className="nav-link active" to={'marketing_cart'}>
              Marketing_cart <i className="fa-solid fa-cart-shopping text-success"></i>
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link active" to={'home'}>Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link active" to={'about'}>About</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link active" to={'products'}>Products</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link active" to={'cards'}>Cards</Link>
          </li>
        </ul>
        <ul className="list-unstyled d-flex gap-3 flex-wrap">
          <li className="nav-item">
            <Link className="nav-link active" to={'login'}>Login</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link active" to={'register'}>Register</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link active" to={'logout'}>LogOut</Link>
          </li>
        </ul>
      </div>
    </div>
  </>
}