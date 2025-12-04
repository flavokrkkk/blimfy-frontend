import { EChannelType } from "@/shared/libs/utils/channelVariables";
import * as z from "zod";

export const UpsertChannelFormSchema = z.object({
  name: z
    .string()
    .min(1, {
      message: "Channel name is required!",
    })
    .refine((name) => name !== "general", {
      message: "Channel name cannot be general",
    }),
  type: z.nativeEnum(EChannelType),
});

export type TypeUpsertChannelFormSchema = z.infer<
  typeof UpsertChannelFormSchema
>;
