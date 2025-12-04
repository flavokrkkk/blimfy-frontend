import { Circle, Moon } from "lucide-react";

export const friendStatusIcons = {
  online: <Circle className="text-green-500 fill-green-500" size={10} />,
  idle: <Moon className="text-yellow-500 fill-yellow-500" size={10} />,
  offline: <Circle className="text-gray-500" size={10} strokeWidth={5} />,
};
