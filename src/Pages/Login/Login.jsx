import { Input ,Button  } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import {  useForm } from "react-hook-form";
import { useContext, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "react-toastify";
import { LoginSchema } from "../../Schema/ScemaLogin";
import { AiOutlineLogin } from "react-icons/ai";
import { tokenContext } from "../../Context/TokenContext";
import {Spinner} from "@heroui/react";

export default function Login() {

let {setToken}=useContext(tokenContext)

  let navigate=useNavigate()
const [isLoading, setisLoading] = useState(false)

const { register, handleSubmit ,control, formState: { errors } } = useForm({
  mode: "onBlur",
  reValidateMode:'onChange',
  resolver:zodResolver(LoginSchema),
    defaultValues:{
    email: "",
    password: "",
  }
})


async function SubmitLogin(values){
  console.log(values)
setisLoading(true )
  try {  
    
 let {data} = await axios.post(`https://route-posts.routemisr.com/users/signin`,values)

    console.log("Form submitted successfully:", data.data.token);

if (data.message == "signed in successfully") {
toast.success("Login successful");
  navigate('/')
  setToken(data.data.token)
  localStorage.setItem('token',data.data.token)
}

  } catch (error) {
   console.log(error)

    if (error.response) {
      toast.error(error.response.data.message) // ✅ بدل error
    } else {
      toast.error("Network error - check your connection")
    }
  }  finally {  
    setisLoading(false)
  }
}




  return (
    <form className=" flex flex-col gap-4" onSubmit={handleSubmit(SubmitLogin)}>

      <h2 className=" text-2xl font-bold text-center text-gray-800 mb-6">
        Login
      </h2>

    
      <Input
        label="Email"
        type="email"
        className=''
        {...register("email")}
                      errorMessage={errors.email && errors.email.message}
isInvalid={!!errors.email}
      />

      <Input
        label="Password"
        type="password"

        {...register("password" )} 
                errorMessage={errors.password && errors.password.message}
isInvalid={!!errors.password}
        
      />
     


      <div className="">
        <Button
          color="primary"
          size="lg"
          radius="xl"
          type="submit"
          className="w-full mt-2 hover:scale-102 transition-transform duration-200 "  disabled={isLoading}
        >
  {isLoading ? (
    <>
          <Spinner color="default"   variant="spinner" labelColor="foreground" />
</>
  ) : (
    <span className="flex items-center gap-2">
      Login
      <AiOutlineLogin />
    </span>
  )}

        </Button>



      </div>


            <p className="text-center text-sm text-gray-500 mt-4">
        Don't have an account?{" "}
        <Link to="register" className="text-shadow-gray-700 font-semibold hover:underline">
          Sign Up
        </Link>
      </p>

    </form>
  );
}

