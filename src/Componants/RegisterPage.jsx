
"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { postUser } from "@/actions/server/auth"
import SocialButton from "./buttons/SocialButton"
import { signIn } from "next-auth/react"
import Swal from "sweetalert2"


export default function RegisterPage() {
  const router = useRouter()

const params = useSearchParams()
 const callback = params.get("callbackUrl") || "/";
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const res = await postUser(form)

    if (res?.error) {
      setError(res.error)
      setLoading(false)
      return
    }
    if(res.insertedId){
 const result = await signIn("credentials" ,{
  email:form.email,
  password: form.password,
  callbackUrl:callback
})
if(result.ok){
    Swal.fire({
      title: "Register successfully!",
      icon: "success",
      draggable: true
    });
    // router.push("/login")
    router.push(callback)
}
else {
      Swal.fire("erro", "Sorry", "error");
    }
    }

  
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h2 className="text-2xl font-bold text-center">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          {error && (
            <p className="text-red-500 text-sm text-center">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full py-2 bg-primary text-white rounded-lg disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
        <SocialButton></SocialButton>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
