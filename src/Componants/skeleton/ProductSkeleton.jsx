import React from 'react';

const ProductSkeleton = () => {
    return (
        <div className=''>
               <div className="card bg-base-100 shadow-xl p-4 space-y-3">
       <div className="skeleton h-40 w-full rounded-xl"></div>
        <div className="skeleton h-4 w-3/4"></div>
        <div className="skeleton h-4 w-1/2"></div>
         <div className="skeleton h-8 w-full"></div>
      </div>
        </div>
    );
};

export default ProductSkeleton;