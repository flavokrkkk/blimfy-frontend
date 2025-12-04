import { z } from "zod";

export const LoginSchema = z.object({
  username: z.string().min(1, {
    message: "Введите имя",
  }),
  password: z.string().min(6, {
    message: "Пароль должен быть не менее 6 символов",
  }),
});

export type TypeLoginSchema = z.infer<typeof LoginSchema>;
