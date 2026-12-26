import z from "zod";

export const signupFormSchema = z.object({
    email: z.email("Invalid email format"),
});
