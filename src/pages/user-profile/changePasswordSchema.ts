import z from "zod";

import { newPasswordSchema } from "../../utils/newPasswordSchema";

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(1, "Current password is required"),
        newPassword: newPasswordSchema,
        confirmNewPassword: z.string(),
    })
    .refine((data) => data.confirmNewPassword === data.newPassword, {
        path: ["confirmNewPassword"],
        message: "Passwords do not match",
    });

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
