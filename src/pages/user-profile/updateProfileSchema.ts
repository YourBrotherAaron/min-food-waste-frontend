import z from "zod";

export const updateProfileSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email format"),
});

export type UpdateProfileValues = z.infer<typeof updateProfileSchema>;
