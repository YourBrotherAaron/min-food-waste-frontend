import z from "zod";

import { newPasswordSchema } from "../../../utils/newPasswordSchema";

export const verifyEmailSchema = z
    .object({
        name: z.string().trim().min(1, "Name is required"),
        password: newPasswordSchema,
        confirmPassword: z.string(),
    })
    .refine((data) => data.confirmPassword === data.password, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    })
