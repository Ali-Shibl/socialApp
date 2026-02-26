import * as z from "zod";

export const ChangePasswordSchema = z.object({
  password: z.string().min(1, "current password is required"),
  
  newPassword: z.string().min(1, "new password is required").regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      "Password must be 8–16 characters and include uppercase, lowercase, number, and special character"
    ),

  confirmNewPassword: z.string().min(1, "confirm password is required"),
}).refine(data => data.newPassword === data.confirmNewPassword, {
  message: "passwords do not match",
  path: ["confirmNewPassword"],
});