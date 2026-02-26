import axios from 'axios'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ChangePasswordSchema } from '../../Schema/ResetPassword'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import { tokenContext } from '../../Context/TokenContext';
import { useContext } from 'react';

export default function Settings() {

  const navigate = useNavigate()

   let { setToken}=useContext(tokenContext)

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(ChangePasswordSchema)
  })

  async function onSubmit(values) {
    try {
      const { data } = await axios.patch(
        'https://route-posts.routemisr.com/users/change-password',
        {
          password: values.password,
          newPassword: values.newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      toast.success("Password changed successfully ")

      localStorage.removeItem("token")
      setToken(null)

      setTimeout(() => {
        navigate('/Auth', { replace: true })
      }, 1500)

      reset()

    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong ")
    }
  }


  

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full md:w-1/2 mx-auto space-y-4 p-4">

      <h2 className="text-xl font-bold text-center">Change Password</h2>

      <div>
        <input
          type="password"
          placeholder="Current Password"
          {...register("password")}
          className="w-full p-2 border rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      <div>
        <input
          type="password"
          placeholder="New Password"
          {...register("newPassword")}
          className="w-full p-2 border rounded"
        />
        {errors.newPassword && (
          <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>
        )}
      </div>

      <div>
        <input
          type="password"
          placeholder="Confirm New Password"
          {...register("confirmNewPassword")}
          className="w-full p-2 border rounded"
        />
        {errors.confirmNewPassword && (
          <p className="text-red-500 text-sm mt-1">{errors.confirmNewPassword.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-500 hover:bg-blue-600 transition text-white w-full py-2 rounded disabled:bg-gray-400"
      >
        {isSubmitting ? "Updating..." : "Update Password"}
      </button>

    </form>
  )
}