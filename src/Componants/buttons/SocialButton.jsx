
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import { FaGoogle } from 'react-icons/fa';
import Swal from 'sweetalert2';

const SocialButton = () => {
const params = useSearchParams()
  const handleSignIn = async () => {
    const result = await signIn("google", {
    //   redirect: "false",
      callbackUrl : params.get("callbackUrl") || "/"

    })
    if(result.ok){
     Swal.fire("success" , "Registered" ,"success")
    };
  };
    return (
        <div>
           <button onClick={handleSignIn} className='btn w-full btn-primary btn-outline flex items-center text-xl mt-3 gap-2'><FaGoogle size={25}></FaGoogle> Google</button> 
        </div>
    );
};

export default SocialButton;