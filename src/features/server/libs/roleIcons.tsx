import { EMemberRole } from "@/shared/libs/utils/memberVariables";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { JSX } from "react";

export const roleIconMap: Record<EMemberRole, JSX.Element | null> = {
  [EMemberRole.GUEST]: null,
  [EMemberRole.MODERATOR]: <ShieldCheck className="h-4 w-4  text-indigo-500" />,
  [EMemberRole.ADMIN]: <ShieldAlert className="h-4 w-4 text-rose-500" />,
};
