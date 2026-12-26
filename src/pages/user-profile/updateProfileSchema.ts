import z from "zod";

export const isDifferentEmail = (email: string, currentEmail: string) =>
    email.trim().toLowerCase() !== currentEmail.toLowerCase();

export const updateProfileSchema = (currentEmail: string) => z
    .object({
        name: z.string().min(1, "Name is required"),
        email: z.email("Invalid email format"),
        currentPassword: z.string(),
    })
    .refine((data) => data.currentPassword !== "" || !isDifferentEmail(data.email, currentEmail), {
        path: ["currentPassword"],
        message: "Current password is required",
    });
