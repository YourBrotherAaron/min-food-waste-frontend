import z from "zod";

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(1, "Current password is required"),
        newPassword: z.string().min(6, "New password must be at least 6 characters long"),
        confirmNewPassword: z.string(),
    })
    .refine((data) => data.confirmNewPassword === data.newPassword, {
        path: ["confirmNewPassword"],
        message: "Passwords do not match",
    });

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
