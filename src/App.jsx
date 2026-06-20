// import React from 'react';
// import Home from './Component/Home/Home';
// import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// import LayOut from './Component/LayOut/LayOut';
// import Products from './Component/Products/Products';
// import Register from './Component/Register/Register';
// import LogOut from './Component/LogOut/LogOut';
// import Login from './Component/Login/Login';
// import About from './Component/About/About';
// import Ditales from './Component/Ditales/Ditales';
// import Cards from './Component/Cards/Cards';
// import Marketing_cart from './Component/Marketing_cart/Marketing_cart';
// import NotFound from './Component/NotFound/NotFound';
// import CartContext  from './Component/Context/CartContext';





// export default function App() {

//   let routers = createBrowserRouter([
//     {path:'/' , element: <LayOut/> , children:[
//       {index:true , element:<Home/>},

//    { path:"home" , element:<Home/> },

//    { path:"products" , element:<Products/> },

//    { path:"register" , element:<Register/> },

//    { path:"logout" , element:<Login/> },

//    { path:"login" , element:<Login/> },

//    { path:"about" , element:<About/> },

//    { path:"ditales" , element:<Ditales/> },

//    { path:"ditales/:id" , element:<Ditales/> },

//    { path:"cards/:id" , element:<Cards/> },

//    { path:"cards/" , element:<Cards/> },
//    { path:"marketing_cart/" , element:<Marketing_cart/> },
//    { path:"marketing_cart/:id" , element:<Marketing_cart/> },

//    { path:"*" , element:<NotFound/> }

//     ]} 
//   ])
//   return <>
//   <div className=" pt-5 mt-4"></div>
// <CartContext  >
//   <RouterProvider router={routers}></RouterProvider>
//  </CartContext  >
//   </>
// }
 // App.js
import React from 'react';
import Home from './Component/Home/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LayOut from './Component/LayOut/LayOut';
import Products from './Component/Products/Products';
import Register from './Component/Register/Register';
import LogOut from './Component/LogOut/LogOut';
import Login from './Component/Login/Login';
import About from './Component/About/About';
import Ditales from './Component/Ditales/Ditales';
import Cards from './Component/Cards/Cards';
import Marketing_cart from './Component/Marketing_cart/Marketing_cart';
import NotFound from './Component/NotFound/NotFound';
import CartProvider from './Component/Context/CartContext';
import ProtectedRout from './Component/ProtectedRout/ProtectedRout';

export default function App() {

  let routers = createBrowserRouter([
    {path:'/' , element: <LayOut/> , children:[
      {index:true , element:<ProtectedRout><Home/></ProtectedRout> },
      { path:"home" , element:<ProtectedRout><Home/></ProtectedRout> },
      { path:"products" , element:<ProtectedRout><Products/></ProtectedRout> },
      { path:"register" , element:<ProtectedRout><Register/></ProtectedRout> },
      { path:"logout" , element:<ProtectedRout><LogOut/> </ProtectedRout>},
      { path:"login" , element:<ProtectedRout><Login/> </ProtectedRout>},
      { path:"about" , element:<ProtectedRout><About/> </ProtectedRout>},
      { path:"ditales" , element:<ProtectedRout><Ditales/></ProtectedRout> },
      { path:"ditales/:id" , element:<ProtectedRout><Ditales/></ProtectedRout> },
      { path:"cards/:id" , element:<ProtectedRout><Cards/></ProtectedRout> },
      { path:"cards/" , element:<ProtectedRout><Cards/></ProtectedRout> },
      { path:"marketing_cart/" , element:<ProtectedRout><Marketing_cart/></ProtectedRout> },
      { path:"marketing_cart/:id" , element:<ProtectedRout><Marketing_cart/></ProtectedRout> },
      { path:"*" , element:<ProtectedRout><NotFound/></ProtectedRout> }
    ]}
  ])

  return <>
    <div className="pt-5 mt-4"></div>
    <CartProvider>
      <RouterProvider router={routers}></RouterProvider>
    </CartProvider>
  </>
}