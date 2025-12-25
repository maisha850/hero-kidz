"use client"

import SocialButton from "@/Componants/buttons/SocialButton"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import Swal from "sweetalert2"

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
const params = useSearchParams()
 const callback = params.get("callbackUrl") || "/";
  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await signIn("credentials", {
      email,
      password,
   redirect:false,
    callbackUrl: params.get("callbackUrl") || "/"
    })

    if (res.ok) {
      router.push(callback)
 
Swal.fire({
  title: "Log In successfully!",
  icon: "success",
  draggable: true
});
    } else {
    Swal.fire({
  icon: "error",
  title: "Oops...",
  text: res.error,

});
    }
  }

  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100"> 
    <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
        Log In
        </h2>
        
     <form onSubmit={handleSubmit} className="space-y-4">
      <input className="input w-full" placeholder="Email" onChange={e => setEmail(e.target.value)} /> <br />
      <input className="input w-full" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /> <br />
      <button className="btn btn-primary w-full">Login</button>
    </form>
    <SocialButton></SocialButton>
          <p className="mt-3">
        Dont have an account?{" "}
        <Link href={`/register?callbackUrl=${callback}`} className="text-primary">Register</Link>
      </p>
   </div>
   </div>
  )
}
