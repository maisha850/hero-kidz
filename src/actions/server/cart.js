// "use server"

// import { authOptions } from "@/app/api/auth/[...nextauth]/route"
// import { ObjectId } from "mongodb"
// import { getServerSession } from "next-auth"
// // import { revalidatePath } from "next/cache"
// import { cache } from "react"

// const { dbConnect, collections } = require("@/lib/dbConnect")

//  const cartCollection = dbConnect(collections.CART)
// export const handleCart=async(productId)=>{
// const {user} = await getServerSession(authOptions)
// if(!user) return {success: false}
// console.log(user)
// // isAdded
// const query = {email: user?.email , productId}
// const isAdded = await cartCollection.findOne(query)
// if(isAdded){
// const update = {
//     $inc:{
//         quantity: 1
//     }
// }
// const result = await cartCollection.updateOne(query , update)
// return {success:Boolean(result.modifiedCount)}
// }
// else{
//     // insert
//     const product = await dbConnect(collections.PRODUCTS).findOne({_id: new ObjectId(productId)})
// const newData = {
//     productId: product._id,
//     title: product.title,
//     image: product.image,
//     price: product.price - (product.price * product.discount) / 100,
//     quantity:1,
//     email:user?.email,
//     userName:user?.name
// }
// const result = await cartCollection.insertOne(newData)
// return {success:Boolean( result.acknowledged)}
// }


// }
// export const getCart=cache(async()=>{
// const {user}= await getServerSession(authOptions)
// if(!user) return []
// const query = {email: user?.email}
// const result = await cartCollection.find(query).toArray()
// return result
// })
// export const deleteCart=async(id)=>{
//     const {user} = await getServerSession(authOptions)
// if(!user) return {success: false}
// if(id.length !== 24){
//     return {success: false}

// }
// const query = {_id: new ObjectId(id) , email: user.email}
// const result = await cartCollection.deleteOne(query)
// // if(Boolean(result.deletedCount)){
// //     revalidatePath("/cart")
// // }
// return {success:Boolean(result.deletedCount)}
// }
// // increase quantity
// export const increaseDb=async(id , quantity)=>{
//    const {user} = await getServerSession(authOptions)
// if(!user) return {success: false}
// if(quantity > 10){
//     return {success: false , message: " you can not buy 10 products at a time"}
// }
// const query = {_id: new ObjectId(id) , email: user.email}
// const update ={
//     $inc:{
//         quantity: 1
//     }
   
// }
//  const result = await cartCollection.updateOne(query , update)
//  return {success:Boolean(result.modifiedCount)}
// }
// // decrease
// export const decreaseDb=async(id , quantity)=>{
//    const {user} = await getServerSession(authOptions)
// if(!user) return {success: false}
// if(quantity < 2){
//     return {success: false , message: " quantity can not empty"}
// }
// const query = {_id: new ObjectId(id) , email: user.email}
// const update ={
//     $inc:{
//         quantity: -1
//     }
   
// }
//  const result = await cartCollection.updateOne(query , update)
//  return {success:Boolean(result.modifiedCount)}
// }
// export const clearCart=async()=>{
//     const {user}= await getServerSession(authOptions)
// if(!user) return {success: false}
// const query = {email: user?.email}
// const result = await cartCollection.deleteMany(query)
// return result

// }
"use server";

import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";

const { dbConnect, collections } = require("@/lib/dbConnect");

const cartCollection = dbConnect(collections.CART);

/* ================= ADD TO CART ================= */
export const handleCart = async (productId) => {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { success: false };

  const userEmail = session.user.email;
  const productObjectId = new ObjectId(productId);

  // 🔐 Always use ObjectId
  const query = {
    email: userEmail,
    productId: productObjectId,
  };

  const isAdded = await cartCollection.findOne(query);

  if (isAdded) {
    const result = await cartCollection.updateOne(query, {
      $inc: { quantity: 1 },
    });
    return { success: Boolean(result.modifiedCount) };
  }

  const product = await dbConnect(collections.PRODUCTS).findOne({
    _id: productObjectId,
  });

  const newData = {
    productId: product._id,
    title: product.title,
    image: product.image,
    price: product.price - (product.price * product.discount) / 100,
    quantity: 1,
    email: userEmail,
    userName: session.user.name,
    createdAt: new Date(),
  };

  const result = await cartCollection.insertOne(newData);
  return { success: Boolean(result.acknowledged) };
};

/* ================= GET CART ================= */
export const getCart = async () => {
  const session = await getServerSession(authOptions);
  if (!session?.user) return [];

  const result = await cartCollection
    .find({ email: session.user.email })
    .toArray();

  // ✅ serialize for client
  return result.map((item) => ({
    ...item,
    _id: item._id.toString(),
    productId: item.productId.toString(),
  }));
};

/* ================= DELETE ITEM ================= */
export const deleteCart = async (id) => {
  const session = await getServerSession(authOptions);
  if (!session?.user || id.length !== 24)
    return { success: false };

  const result = await cartCollection.deleteOne({
    _id: new ObjectId(id),
    email: session.user.email,
  });

  return { success: Boolean(result.deletedCount) };
};

/* ================= INCREASE ================= */
export const increaseDb = async (id, quantity) => {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { success: false };

  if (quantity >= 10) {
    return { success: false, message: "You can’t buy more than 10" };
  }

  const result = await cartCollection.updateOne(
    { _id: new ObjectId(id), email: session.user.email },
    { $inc: { quantity: 1 } }
  );

  return { success: Boolean(result.modifiedCount) };
};

/* ================= DECREASE ================= */
export const decreaseDb = async (id, quantity) => {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { success: false };

  if (quantity <= 1) {
    return { success: false, message: "Quantity can’t be empty" };
  }

  const result = await cartCollection.updateOne(
    { _id: new ObjectId(id), email: session.user.email },
    { $inc: { quantity: -1 } }
  );

  return { success: Boolean(result.modifiedCount) };
};

/* ================= CLEAR CART ================= */
export const clearCart = async () => {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { success: false };

  await cartCollection.deleteMany({
    email: session.user.email,
  });

  return { success: true };
};
