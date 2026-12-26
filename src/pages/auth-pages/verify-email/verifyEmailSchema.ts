import z from "zod";

export const verifyEmailSchema = z
    .object({
        name: z.string().trim().min(1, "Name is required"),
        password: z.string()
            .min(6, "Password must be at least 6 characters long")
            .max(72, "Password must be at most 72 characters long"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.confirmPassword === data.password, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    })
