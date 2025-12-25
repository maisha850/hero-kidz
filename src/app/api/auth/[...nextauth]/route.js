import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { collections, dbConnect } from "@/lib/dbConnect"
import GoogleProvider from "next-auth/providers/google";



export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const usersCollection = dbConnect(collections.USERS)

        const user = await usersCollection.findOne({
          email: credentials.email,
        })

        if (!user) throw new Error("User not found")

        const isPasswordCorrect = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordCorrect) throw new Error("Invalid password")

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        }
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    // ✅ SAVE GOOGLE USER TO DB
    async signIn({ user, account }) {
      if (account.provider === "google") {
        const usersCollection = dbConnect(collections.USERS)

        const existingUser = await usersCollection.findOne({
          email: user.email,
        })
        if(existingUser){
          return ({message: "user already exists"})
        }

       
          await usersCollection.insertOne({
            name: user.name,
            email: user.email,
            role: "user",
            provider: "google",
            createdAt: new Date(),
          })
        
      }
      return true
    },

    // ✅ ADD ROLE TO TOKEN
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role || "user"
      }
      return token
    },

    // ✅ ADD ROLE TO SESSION
    async session({ session, token }) {
      session.user.role = token.role
      return session
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
}
 const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }