"use client"
import { handleCart } from '@/actions/server/cart';
import { useSession } from 'next-auth/react';
import { usePathname, useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { FaCartPlus } from 'react-icons/fa';
import Swal from 'sweetalert2';

const CartButton = ({product}) => {
    const session = useSession()
    const router = useRouter()
    const path = usePathname()
    const[isloading , setIsloading]=useState(false)
    const isLogIn = session.status === "authenticated"
const add2cart=async()=>{
    setIsloading(true)
    if(isLogIn){
const result = await handleCart(product._id)
if(result.success){
    Swal.fire("Added to Cart" , product?.title, "success")
}
else{
    Swal.fire("Opps!", "Something went wrong", "error")
}
setIsloading(false)
    }
    else{
router.push(`/login?callbackUrl=${path}`)
setIsloading(false)
    }
    

}
    return (
        <div>
            <button disabled={session.status === "loading" || isloading} onClick={add2cart} className='btn px-38 btn-primary flex gap-2 items-center '><FaCartPlus></FaCartPlus> Add to Cart</button>
        </div>
    );
};

export default CartButton;