
"use server"

import { collections, dbConnect } from "@/lib/dbConnect"
import bcrypt from "bcryptjs"

export const postUser = async (form) => {
  const { name, email, password } = form

  if (!name || !email || !password) {
    return { error: "All fields are required" }
  }

  const userCollection = dbConnect(collections.USERS)

  const existingUser = await userCollection.findOne({ email })

  if (existingUser) {
    return { error: "User already exists" }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const newUser = {
    name,
    email,
    password: hashedPassword,
    role: "user",
    createdAt: new Date(),
  }

  const result = await userCollection.insertOne(newUser)

  if (result.acknowledged) {
    return {
      success: true,
      insertedId: result.insertedId.toString(),
    }
  }

  return { error: "Registration failed" }
}
