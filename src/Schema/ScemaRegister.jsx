import  *  as z from 'zod'


export const RegisterSchema = z.object({
  name: z.string().min(3, "min chars is three").max(10, "max chars is ten"),
   email: z.string().email("invalid email"),
  password: z.string().min(1, "password is required ").regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      "Password must be 8–16 characters and include uppercase, lowercase, number, and special character"
    ),
  rePassword: z.string().min(1, "confirm password is required"),
  dateOfBirth: z.string().refine((value)=> new Date(value) < new Date() , 'Date must be in the past'),
  gender: z.enum(['female','male'])
}).refine(data => data.password === data.rePassword, {
  message: "passwords do not match",
  path: ["rePassword"],
});
