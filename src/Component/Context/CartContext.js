// // import { createContext, useState } from "react";

// // export let CartContext  =  createContext();

// // export default function CartProvider({children}) {

// //     const [cart, setCart] = useState([]);

// //     function addToCart(product) {
// //        let exists = cart.find(
// //         item => item.id === product.id
// //        ) ;
// //        if(exists){
// //         setCart(
// //             cart.map(
// //                 item => item.id === product.id ? {...item , total:item.total + 1}:item
// //             )
// //         )
// //        }else{
// //         setCart([
// //             ...cart , {...product , total : 1}
// //         ])
// //        }
// //     }

// //     function removCart(id) {
// //         setCart(
// //             cart.filter(itme =>itme.id !== id)
// //         )
// //     }

// //    let totalPrice = 
// //    cart.reduce((total , item) => total + (item.price * item.total) , 0)
// //    return <>
// //    <CartContext.Provider value = {{
// //      cart,
// //       addToCart,
// //       removCart,
// //       totalPrice
// //    }} >
// //     {children}
// //    </CartContext.Provider>
// //    </>
// // }
// import { createContext, useState, useEffect } from "react";


// export const CartContext = createContext();

// export default function CartProvider({ children }) {

// let userEmail = localStorage.getItem('userEmail');

//   let [cart, setCart] = useState(()=>{
//     return JSON.parse(
//       localStorage.getItem(`cart_${userEmail}`)
//     ) || [];
//   });
   
//   function addToCart(product) {

//     let exists = cart.find(
//       item => item.id === product.id
//     );

//     if (exists) {

//       setCart(
//         cart.map(item =>
//           item.id === product.id
//           ? { ...item, total: item.total + 1 }
//           : item
//         )
//       );

//     } else {

//       setCart([
//         ...cart,
//         { ...product, total: 1 }
//       ]);

//     }
//   }

//   function removCart(id) {
//     setCart(
//       cart.filter(item => item.id !== id)
//     );
//   }

//   let totalPrice =
//     cart.reduce(
//       (total, item) =>
//         total + (item.price * item.total),
//       0
//     );

//     useEffect(() => {

//   if(userEmail){
//     localStorage.setItem(
//       `cart_${userEmail}`,
//       JSON.stringify(cart)
//     );
//   }

// }, [cart, userEmail]);

// useEffect(() => {

//   if(userEmail){
//     let savedCart =
//       JSON.parse(
//         localStorage.getItem(`cart_${userEmail}`)
//       ) || [];

//     setCart(savedCart);
//   }

// }, [userEmail]);
//   return (
//     <CartContext.Provider value={{
//       cart,
//       addToCart,
//       removCart,
//       totalPrice
//     }}>
//       {children}
//     </CartContext.Provider>
//   );
// } 
// Component/Context/CartContext.js
import React, { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {

  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem('userEmail')
  );

  const [cart, setCart] = useState(() => {
    const email = localStorage.getItem('userEmail');
    return JSON.parse(localStorage.getItem(`cart_${email}`)) || [];
  });

  function addToCart(product) {
    let exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, total: item.total + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, total: 1 }]);
    }
  }

  function removCart(id) {
    setCart(cart.filter(item => item.id !== id));
  }

  let totalPrice = cart.reduce(
    (total, item) => total + (item.price * item.total),
    0
  );

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem(`cart_${userEmail}`, JSON.stringify(cart));
    }
  }, [cart, userEmail]);

  function loginUser(email) {
    localStorage.setItem('userEmail', email);
    setUserEmail(email);
    const savedCart = JSON.parse(localStorage.getItem(`cart_${email}`)) || [];
    setCart(savedCart);
  }

  function logoutUser() {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('token');
    setUserEmail(null);
    setCart([]);
  }

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removCart,
      totalPrice,
      loginUser,
      logoutUser,
      userEmail
    }}>
      {children}
    </CartContext.Provider>
  );
}