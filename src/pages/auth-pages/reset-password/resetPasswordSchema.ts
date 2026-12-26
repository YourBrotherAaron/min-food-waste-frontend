import z from "zod";

import { newPasswordSchema } from "../../../utils/newPasswordSchema";

export const resetPasswordSchema = z
    .object({
        password: newPasswordSchema,
        confirmPassword: z.string(),
    })
    .refine((data) => data.confirmPassword === data.password, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    })
