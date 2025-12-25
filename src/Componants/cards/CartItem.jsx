"use client"

import { useState } from "react"
import Image from "next/image"
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa"
import Swal from "sweetalert2"
import { decreaseDb, deleteCart, increaseDb } from "@/actions/server/cart"

const CartItem = ({ item, removeItems , updateQuantity}) => {
  const { title, image, price,_id , quantity} = item
  // const [quantity, setQuantity] = useState(item.quantity)
const [loading ,setLoading]=useState(false)
  const onIncrease = async() => {
    setLoading(true)
    const result = await increaseDb(_id , quantity )
    if(result.success){
        Swal.fire("success" , "Quantity increased" , "success")
        updateQuantity(_id , quantity+1)
    }
    setLoading(false)
  }

  const onDecrease =async() => {
    setLoading(true)
      const result = await decreaseDb(_id , quantity )
    if(result.success){
        Swal.fire("success" , "Quantity decreased" , "success")
        updateQuantity(_id , quantity-1)
    }
    setLoading(false)
  }

  const onDelete=async()=>{
Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then(async(result) => {
  
  if (result.isConfirmed) {
  const res = await deleteCart(_id)
  if(res.success){
    removeItems(_id)
      Swal.fire({
      title: "Deleted!",
      text: `${title} has been deleted.`,
      icon: "success"
    });
  }
  else{
      Swal.fire({
      title: "Opps!",
      text: "Something went wrong",
      icon: "error"
    });
  }
  
  }
});
  }

  return (
    <div className="card card-side bg-base-100 shadow-md ">
      {/* Image */}
      <figure className="w-28 h-28 p-2">
        <Image
          src={image}
          alt={title}
          width={120}
          height={120}
          className="object-cover rounded-lg"
        />
      </figure>

      {/* Content */}
      <div className="card-body py-4">
        <h2 className="card-title text-base md:text-lg">
          {title}
        </h2>

        <p className="text-primary font-semibold">
          ৳ {price}
        </p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={onDecrease}
            disabled={quantity === 1 || loading}
            className="btn btn-sm btn-outline"
          >
            <FaMinus />
          </button>

          <span className="font-semibold text-lg">
            {quantity}
          </span>

          <button
          disabled={quantity === 10 || loading}
            onClick={onIncrease}
            className="btn btn-sm btn-outline"
          >
            <FaPlus />
          </button>
        </div>
      </div>

      {/* Delete Button */}
      <div className="flex items-center pr-4">
        <button
          onClick={onDelete}
          className="btn btn-sm btn-error btn-outline"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  )
}

export default CartItem
