import React from 'react';
// import products from '@/app/data/toys.json'
import ProductCard from './cards/ProductCard';
import { getProducts } from '@/actions/server/product';

const Products = async() => {
const products = await getProducts()
    return (
        <div>
          <h3 className='text-4xl font-bold text-center mb-8'>Our Products</h3>
     <div className='grid md: grid-cols-3 gap-8'>
             {
            products.map(product=><ProductCard key={product._id} product={product}></ProductCard>)
          }
     </div>
        </div>
    );
};

export default Products;