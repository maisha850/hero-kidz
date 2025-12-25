import Products from '@/Componants/Products';
import React from 'react';
export const metadata = {
  title: "All products"
}
const ProductPage = () => {
    return (
        <div>
            <Products></Products>
        </div>
    );
};

export default ProductPage;