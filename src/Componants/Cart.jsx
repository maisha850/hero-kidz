"use client"
import { useMemo, useState } from 'react';
import CartItem from './cards/CartItem';
import Link from 'next/link';


const Cart = ({cartItem = []}) => {
    const [items , setItems]=useState(cartItem)
    const totalItem = useMemo(()=> items.reduce((acm , item)=>acm+item.quantity , 0),[items])
    const totalPrice = useMemo(()=>items.reduce((acc , item)=> acc + (item.quantity * item.price), 0) , [items])
    const removeItems=(id)=>{
setItems(prevItem=>prevItem.filter(item=>item._id !== id))
    }
    const updateQuantity=(id , q)=>{

    setItems((prevItems) =>
      prevItems.map((item) =>
        item._id == id ? { ...item, quantity: Number(q) } : item
      )
    );
    }
    return (
        <div>
               <h3 className='font-bold text-2xl p-5'> <span className='text-primary'>{items.length} </span>Items are found</h3>
               <div className='flex gap-6'>
                <div className='flex-3 space-y-5'>
                    {
                        items.map(item=><CartItem key={item._id.toString()} item={item} removeItems={removeItems}updateQuantity={updateQuantity}></CartItem>)
                    }
                </div>
     <div className="flex-1">
        <div className="card bg-base-100 shadow-xl p-4 sticky top-4">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          <div className="space-y-2 text-sm">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex justify-between border-b pb-1"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    Qty: {item.quantity} × ৳{item.price}
                  </p>
                </div>
                <p className="font-semibold">৳{item.price * item.quantity}</p>
              </div>
            ))}
          </div>

          <div className="divider"></div>

          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Total Items</span>
              <span>{totalItem}</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>Total Price</span>
              <span>৳{totalPrice}</span>
            </div>
          </div>

        <Link href={'/checkout'} className='btn btn-primary'>Confirm</Link>
        </div>
      </div>


            </div>
        </div>
    );
};

export default Cart;