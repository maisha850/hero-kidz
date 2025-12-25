import { getCart } from '@/actions/server/cart';
import CheckOutForm from '@/Componants/CheckOutForm';
import React from 'react';

const CheckOut = async() => {
        const cartItems = await getCart()
        const formattedItem = cartItems.map(item=>({...item , _id: item._id.toString()}))
    return (
        <div>
                  <h3 className='text-5xl font-bold'>| CheckOut <span className='text-primary'>Form</span></h3>
            <CheckOutForm cartItems={formattedItem}></CheckOutForm>
        </div>
    );
};

export default CheckOut;