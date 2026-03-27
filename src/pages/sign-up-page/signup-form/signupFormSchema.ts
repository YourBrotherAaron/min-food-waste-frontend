import z from "zod";

export const signupFormSchema = z
    .object({
        email: z.email("Invalid email format"),
        name: z.string().min(1, "Name is required"),
        password: z.string().min(6, "Password must be at least 6 characters long"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.confirmPassword === data.password, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    })

export type SignupFormValues = z.infer<typeof signupFormSchema>;