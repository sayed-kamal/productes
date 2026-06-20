// import React, { useContext } from 'react';
// import style from './Ditales.module.css';
// import { Link, useParams } from 'react-router-dom';
// import { useQuery } from '@tanstack/react-query';
// import axios from 'axios';
// import {CartContext} from '../Context/CartContext';






// export default function Ditales() {

// let {addToCart} = useContext(CartContext )

//   let {id} = useParams();
  

//   function getData() {
//     return axios.get(`https://dummyjson.com/products/${id}`);
//   }
//     let {data , isLoading , isError} = useQuery({
//       queryKey:['Details',id],
//       queryFn:getData
//     });


//   let product = data?.data;


  

// if(isError){
//  return (
//     <div className=" error p-3 text-center">
// Error Loading Product
//   </div>
//  )
// }

// if(isLoading){
//   return (
//      <div className=" error p-3 text-center">
// <i className="fas fa-spinner fa-spin w-100"></i>
//   </div>
//   )
// }

  

//   return<>
  
//   <div className="container">
//     <div className="Ditales">
//       <div className={`${style.images}`}>
//       {product?.images?.map
//       ((img , ind) => 
//        <img key={ind} 
//        src={img} alt=""
//        className=''
//        /> ) }
//       </div>
//       {/* <img src={product?.thumbnail} alt="" /> */}
//       <h1 className='h2 text-center'>{product.title}</h1>
//       <p className="h4 text-center">
//         {product.description}
//       </p>
//       <div className=" text-center">

      
//       <p className=" h2">
//         price :{product.price} Eg 
//       </p>
//       <Link to={`/marketing_cart/${product.id}`} >
//       <button onClick={() => addToCart(product)} className="  p-3 btn bg-success fs-2 text-light w-100">
//         Add To Card
//       </button>
//       </Link>
//       </div>

//     </div>
//   </div>
//   </>
// }

// Component/Ditales/Ditales.js
import React, { useContext } from 'react';
import style from './Ditales.module.css';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { CartContext } from '../Context/CartContext';

export default function Ditales() {

  let { addToCart } = useContext(CartContext);
  let { id } = useParams();

  function getData() {
    return axios.get(`https://dummyjson.com/products/${id}`);
  }

  let { data, isLoading, isError } = useQuery({
    queryKey: ['Details', id],
    queryFn: getData
  });

  let product = data?.data;

  if (isError) {
    return (
      <div className="error p-3 text-center">
        Error Loading Product
      </div>
    );
  }

  if (isLoading || !product) {
    return (
      <div className="error p-3 text-center">
        <i className="fas fa-spinner fa-spin w-100"></i>
      </div>
    );
  }

  return <>
    <div className="container">
      <div className="Ditales ">
        <div className={`${style.images}`}>
          {product?.images?.map((img, ind) =>
            <img key={ind} src={img} alt="" className='' />
          )}
        </div>

        <h1 className='h2 text-center'>{product.title}</h1>
        <p className="h4 text-center">
          {product.description}
        </p>

        <div className="text-center">
          <p className="h2">
            price : {product.price} Eg
          </p>
          <Link to={`/marketing_cart/${product.id}`}>
            <button onClick={() => addToCart(product)} className="p-3 btn bg-success fs-2 text-light w-100">
              Add To Card
            </button>
          </Link>
        </div>
      </div>
    </div>
  </>
}