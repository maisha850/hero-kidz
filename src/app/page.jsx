import Banner from "@/Componants/Banner";
import Products from "@/Componants/Products";
import Test from "@/Componants/Test";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/route";


export default async function Home() {
  const session =await  getServerSession(authOptions)

  return (
    <div className=" space-y-20">
      {/* <p>{JSON.stringify(session)}</p>
      <Test></Test> */}
 <section>
   <Banner></Banner>
 </section>
 <section>
  <Products></Products>
 </section>
    </div>
  );
}
