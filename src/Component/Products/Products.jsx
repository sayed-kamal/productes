// import React from 'react';
// import style from './Products.module.css';
// import { useQuery } from '@tanstack/react-query';
// import axios from 'axios';
// import { Link } from 'react-router-dom';


// export default function Products() {
//    function getData() {
//     return axios.get('https://dummyjson.com/products')
//   };
//   let { data, isLoading ,isError } = useQuery({
//     queryKey:['products'],
//     queryFn:getData
//   });

//   let All_products = data?.data?.products
  
  
//   return<>
//   <h1 className=' text-center'>Products</h1>
//   <div className={`container ${style.Products} pt-5`}>
//     {isLoading ? <div className=""> <i className="fas fa-spinner fa-spin w-100"></i> </div>: 
//   All_products.map(product =>( 
//     <div key={product.id} className={` ${style.product} text-center`}>
//       <img className=' w-100' src={product.thumbnail} alt="" />
//       <h2 className="">{product?.title?.split(" ").splice(0,2).join(' ')}</h2>
//       <Link to={`/ditales/${product.id}`} ><button className = "">show mor....</button></Link>
//     </div>
//   ))}
//   </div>

//   </>
// }

// Component/Products/Products.js
import React from 'react';
import style from './Products.module.css';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Products() {

  function getData() {
    return axios.get('https://dummyjson.com/products');
  }

  let { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getData
  });

  let All_products = data?.data?.products;

  return <>
    <h1 className='text-center'>Products</h1>
    <div className={`container ${style.Products} pt-5`}>
      {isLoading ? (
        <div className="text-center">
          <i className="fas fa-spinner fa-spin w-100"></i>
        </div>
      ) : isError ? (
        <div className="text-center">Error Loading Products</div>
      ) : (
        All_products?.map(product => (
          <div key={product.id} className={`${style.product} text-center`}>
            <img className='w-100' src={product.thumbnail} alt="" />
            <h2>{product?.title?.split(" ").splice(0, 2).join(' ')}</h2>
            <Link to={`/ditales/${product.id}`}>
              <button className="">show mor....</button>
            </Link>
          </div>
        ))
      )}
    </div>
  </>
}