import z from "zod";

// The backend can't store longer passwords. Accents and emoji take more than one byte.
const MAX_BYTES = 72;

export const newPasswordSchema = z.string()
    .min(6, "Password must be at least 6 characters long")
    .refine(
        (password) => new TextEncoder().encode(password).length <= MAX_BYTES,
        "Password is too long: use at most 72 characters, or fewer with accents or emoji",
    );
