"use client"

import { createOrders } from "@/actions/server/order"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useMemo } from "react"
import Swal from "sweetalert2"

const CheckOutForm = ({ cartItems = [] }) => {
const session = useSession()
const router = useRouter()
  const total = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
  }, [cartItems])
  if(session.status === "loading"){
    return <h2>Loading...</h2>
  }
  const handleSubmit=async(e)=>{
e.preventDefault()
    const form = e.target;

    const payload = {
      name: form.name.value,
      email: form.email.value,
      contact: form.phone.value,
      address: form.delivery.value,
      instruction: form.instruction.value,
    };
const result = await createOrders(payload)
if(result.success){
    Swal.fire("success", "order placed successfully!", "success")
    router.push('/')
}
else{
    Swal.fire("error", "something went wrong!", "error")  
    router.push('/cart')
}

  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* LEFT – CUSTOMER INFO */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Delivery Information</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={session?.data?.user?.name}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary"
            readOnly
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
             value={session?.data?.user?.email}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary"
            readOnly
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary"
          />

          <textarea
            placeholder="Delivery Address"
            name="delivery"
            rows="3"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary"
          />
          <textarea
            placeholder="Special Instruction"
            name="instruction"
            rows="3"
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary"
          />

          <button
            type="submit"
            className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition"
          >
            Place Order
          </button>
        </form>
      </div>

      {/* RIGHT – ORDER SUMMARY */}
      <div className="bg-gray-50 rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

        <div className="space-y-3">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-gray-500">
                  {item.quantity} × ৳{item.price}
                </p>
              </div>
              <p className="font-semibold">
                ৳{item.price * item.quantity}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-4 pt-4 border-t text-lg font-semibold">
          <span>Total</span>
          <span>৳{total}</span>
        </div>
      </div>
    </div>
  )
}

export default CheckOutForm
