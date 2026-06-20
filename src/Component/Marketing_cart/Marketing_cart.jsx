// import React, { useContext } from 'react';
// import { CartContext } from '../Context/CartContext';
// import { Link } from 'react-router-dom';






// export default function MarketingCart() {

//   let { cart, removCart, totalPrice } = useContext(CartContext);
    

//   return (
//     <>
     

//       <div className="container">

//         {cart.length === 0 ? (

//           <h2 className='text-center'>
//             Cart Is Empty
//           </h2>

//         ) : (

//           <>
//             {cart.map(product => (

//               <div
//                 key={product.id}
//                 className='border p-3 mb-3 d-flex justify-content-between align-items-center'
//               >

//                 <div>

//                   <img
//                     src={product.thumbnail}
//                     alt=""
//                     width="100"
//                   />

//                   <h3>{product.title}</h3>

//                   <p>
//                     Price: {product.price}$
//                   </p>

//                   <p>
//                     Quantity: {product.total}
//                   </p>

//                   <p>
//                     Total Product Price:
//                     {product.price * product.total}$
//                   </p>

//                 </div>

//                 <button
//                   className='btn btn-danger'
//                   onClick={() =>
//                     removCart(product.id)
//                   }
//                 >
//                   Remove
//                 </button>

//               </div>

//             ))}

//          <div className=" d-flex align-items-center justify-content-center gap-5">
//              <h2 className='text-center'>
//               Total Price: <span className=' p-1 bg-warning text-light fs-3'>{totalPrice}$</span>
//             </h2>
//             <Link to={'/Login'} >
//             <button className=" btn btn-primary text-center">Buy Now</button>
//             </Link>
//          </div>
            

//           </>
//         )}

//       </div>
//     </>
//   );
// }
// Component/Marketing_cart/Marketing_cart.js
import React, { useContext } from 'react';
import { CartContext } from '../Context/CartContext';
import { Link } from 'react-router-dom';

export default function MarketingCart() {

  let { cart, removCart, totalPrice } = useContext(CartContext);

  return (
    <>
      <div className="container">

        {cart.length === 0 ? (
          <h2 className='text-center'>
            Cart Is Empty
          </h2>
        ) : (
          <>
            {cart.map(product => (
              <div
                key={product.id}
                className='border p-3 mb-3 d-flex justify-content-between align-items-center'
              >
                <div>
                  <img src={product.thumbnail} alt="" width="100" />
                  <h3>{product.title}</h3>
                  <p>Price: {product.price}$</p>
                  <p>Quantity: {product.total}</p>
                  <p>
                    Total Product Price: {product.price * product.total}$
                  </p>
                </div>

                <button
                  className='btn btn-danger'
                  onClick={() => removCart(product.id)}
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="d-flex align-items-center justify-content-center gap-5">
              <h2 className='text-center'>
                Total Price: <span className='p-1 bg-warning text-light fs-3'>{totalPrice}$</span>
              </h2>
              <Link to={'/login'}>
                <button className="btn btn-primary text-center">Buy Now</button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}