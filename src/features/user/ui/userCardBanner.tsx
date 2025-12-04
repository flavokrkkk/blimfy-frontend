import { ICurrentUser } from "@/entities/user/types";
import { Image } from "@/shared/ui/image";
import { Pen } from "lucide-react";
import { FC } from "react";

interface IUserCardBanner {
  currentUser: ICurrentUser;
  onSetting: () => void;
}

export const UserCardBanner: FC<IUserCardBanner> = ({
  currentUser,
  onSetting,
}) => {
  return (
    <div className="h-[105px] bg-indigo-600 relative">
      <div className="absolute top-3 right-3 flex gap-2">
        <button
          className={
            "p-2 rounded-full bg-indigo-700/50 border-2 border-indigo-400/30 hover:border-indigo-400/60 transition-colors"
          }
          onClick={onSetting}
        >
          <Pen className="w-4 h-4 text-white" />
        </button>
      </div>

      <div className="absolute -bottom-10 left-4 flex">
        <div className="relative">
          <Image
            alt="user-image"
            src={currentUser.avatar || "/images/blimfy-logo-v2.png"}
            width={90}
            height={90}
            className="rounded-full border-[6px] border-gray-mode-600"
          />
          <div
            className="absolute bottom-1.5 right-1.5 w-5 h-5 bg-gray-mode-700 
                    rounded-full border-2 border-gray-mode-600 flex 
                    items-center justify-center"
          >
            <div className="w-3 h-3 bg-green-500 rounded-full pulse-animation" />
          </div>
        </div>
      </div>
    </div>
  );
};
