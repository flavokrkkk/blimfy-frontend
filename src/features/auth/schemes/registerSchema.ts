import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.string().email({
    message: "Введите корректный email",
  }),
  username: z.string().min(1, {
    message: "Введите имя",
  }),
  password: z.string().min(6, {
    message: "Пароль должен быть не менее 6 символов",
  }),
});

export type TypeRegisterSchema = z.infer<typeof RegisterSchema>;
