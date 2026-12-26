import z from "zod";

export const resetPasswordSchema = z
    .object({
        password: z.string()
            .min(6, "Password must be at least 6 characters long")
            .max(72, "Password must be at most 72 characters long"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.confirmPassword === data.password, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    })
