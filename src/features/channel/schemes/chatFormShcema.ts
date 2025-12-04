import * as z from "zod";

export const ChatFormSchema = z.object({
  fileUrl: z.string().optional(),
  content: z.string().min(1),
});

export type TypeChatFormSchema = z.infer<typeof ChatFormSchema>;
