import { getCart } from '@/actions/server/cart';

import Cart from '@/Componants/Cart';
import React from 'react';

const CartPage = async() => {
    const cartItems = await getCart()
    const formattedItem = cartItems.map(item=>({...item , _id: item._id.toString(),  productId: item.productId?.toString(), }))
    console.log(cartItems[0])
    return (
        <div>
            <h3 className='text-5xl font-bold'>| My <span className='text-primary'>Cart</span></h3>
         
         <Cart cartItem={formattedItem}></Cart>
           
        </div>
    );
};

export default CartPage;