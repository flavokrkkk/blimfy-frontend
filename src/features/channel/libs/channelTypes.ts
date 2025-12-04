import { EChannelType } from "@/shared/libs/utils/channelVariables";

export const channelTypes: Array<{ label: string; value: EChannelType }> = [
  { label: "Text 📄", value: EChannelType.TEXT },
  { label: "Voice 🔊", value: EChannelType.VOICE },
];
