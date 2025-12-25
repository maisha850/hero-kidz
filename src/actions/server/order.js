"use server"
import { getServerSession } from "next-auth";
import { clearCart, getCart } from "./cart";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { transporter } from "@/lib/sendEmail";
import { orderInvoiceTemplate } from "@/lib/orderInvoiceTemplate";

const { dbConnect, collections } = require("@/lib/dbConnect");

const orderCollections = dbConnect(collections.ORDERS)

export const createOrders = async(payload)=>{
    const {user}= await getServerSession(authOptions)
if(!user) return {success: false}
const cart = await getCart()
if (cart.length == 0) {
    return { success: false };
  }
const totalPrice = cart.reduce((acc , item)=>acc + (item.quantity * item.price) , 0)
const newOrder = {
    createdAt:new Date().toISOString(),
    items:cart,
    ...payload, 
    totalPrice
}
const result = await orderCollections.insertOne(newOrder)
console.log(result)
if (result.insertedId) {
    await clearCart();

    // 📧 Send invoice email
    await transporter.sendMail({
      from: `"My Shop" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "Your Order Invoice",
      html: orderInvoiceTemplate({
        user: user,
        items: cart,
        totalPrice,
        orderId: result.insertedId.toString(),
      }),
    });
  }

  return { success: Boolean(result.insertedId) };

}

