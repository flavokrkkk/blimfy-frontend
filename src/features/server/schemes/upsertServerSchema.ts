import * as z from "zod";

export const UpsertFormSchema = z.object({
  name: z.string().min(1, {
    message: "Server name is required!",
  }),
  icon: z.string().min(1, {
    message: "Server image is required!",
  }),
});

export type TypeUpsertFormSchema = z.infer<typeof UpsertFormSchema>;
