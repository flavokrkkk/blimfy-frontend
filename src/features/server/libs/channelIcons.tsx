import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { Hash, LucideProps, Mic, Volume2 } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export const iconMap = {
  [EChannelType.TEXT]: <Hash className="mr-2 h-4 w-4" />,
  [EChannelType.VOICE]: <Mic className="mr-2 h-4 w-4" />,
};

export const iconMapParse: Record<
  EChannelType,
  ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >
> = {
  [EChannelType.TEXT]: Hash,
  [EChannelType.VOICE]: Volume2,
};
