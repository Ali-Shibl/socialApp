import { Input ,Button , RadioGroup, Radio } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { useState } from "react";
import { RegisterSchema } from "../../Schema/ScemaRegister";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "react-toastify";
import {Spinner} from "@heroui/react";

export default function Register() {

  let navigate=useNavigate()
const [isLoading, setisLoading] = useState(false)

const { register, handleSubmit ,control, formState: { errors } } = useForm({
  mode: "onBlur",
  reValidateMode:'onChange',
  resolver:zodResolver(RegisterSchema),
    defaultValues:{
    name: "",
    email: "",
    password: "",
    rePassword: "",
    dateOfBirth: '',
    gender:''
  }
})


async function SubmitRegister(values){
  console.log(values)
setisLoading(true )
  try {  
    
 let {data} = await axios.post(`https://route-posts.routemisr.com/users/signup`,values)

    console.log("Form submitted successfully:", data);

if (data.message == "account created") {
  toast.success(data.message)
  navigate('/Auth')
}

  } catch (error) {
        toast.error(error.response.data.message)


  }  finally {  
    setisLoading(false)
  }
}




  return (
    <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={handleSubmit(SubmitRegister)}>

      <h2 className="md:col-span-2 text-2xl font-bold text-center text-gray-800 mb-6">
        Create your account
      </h2>

      <Input
        label="Full Name"
        type="text"
        className="md:col-span-2"
        {...register("name")}

              errorMessage={errors.name && errors.name.message}
isInvalid={!!errors.name}

      />
      <Input
        label="Email"
        type="email"
        className='md:col-span-2'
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
      <Input
        label="Confirm Password"
        type="password"
        {...register("rePassword" )}
                errorMessage={errors.rePassword && errors.rePassword.message}
isInvalid={!!errors.rePassword}
        
      />

<Input className="md:col-span-2" label="Birth date"                  errorMessage={errors.dateOfBirth && errors.dateOfBirth.message}
isInvalid={!!errors.dateOfBirth}    type="date"  {...register("dateOfBirth")  }/>


      <div className="md:col-span-2"> 
<Controller
  name="gender"
  control={control}
  render={({ field }) => (
    <RadioGroup
      label="Gender"
      {...field}
      isInvalid={!!errors.gender}
      errorMessage={errors.gender?.message}
    >
      <Radio value="male">Male</Radio>
      <Radio value="female">Female</Radio>
    </RadioGroup>
  )}
/>


      </div>

      <div className="md:col-span-2">
        <Button
          color="primary"
          size="lg"
          radius="xl"
          type="submit"
          className="w-full mt-2 hover:scale-102 transition-transform duration-200 "  disabled={isLoading}
        >
           {isLoading ?  <Spinner color="default"   variant="spinner" labelColor="foreground" />  : "Create Account"}
        </Button>
      </div>


      <p className="md:col-span-2 text-center text-sm text-gray-500 mt-4">
        Already have an account?{" "}
        <Link to="/auth" className="text-shadow-gray-700 font-semibold hover:underline">
          Login
        </Link>
      </p>

    </form>
  );
}
