import { FC } from "react";
import { UserAvatar } from "./userAvatar";
import { ICurrentUser } from "@/entities/user/types";
import TooltipAction from "@/shared/ui/tooltipAction";
import { Settings } from "lucide-react";
import { useActions } from "@/shared/hooks/useActions";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomSelectors } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { mediaRoomToolSliceSelectorsCache } from "@/entities/mediaRoom/models/store/selectors";
import { UserMediaControl } from "./userMediaControl";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdownMenu";
import { UserCardBanner } from "./userCardBanner";
import { UserCardContent } from "./userCardContent";
import { Icon } from "@/shared/ui/icon/ui/icon";
import { IconTypes } from "@/shared/ui/icon/lib/icon";

interface IUserControl {
  currentUser: ICurrentUser;
}
export const UserControl: FC<IUserControl> = ({ currentUser }) => {
  const selectRoomType = useAppSelector(mediaRoomSelectors.selectRoomType);
  const isConnected = useAppSelector(
    mediaRoomToolSliceSelectorsCache.isConnected
  );

  const { setOpenWidget } = useActions();

  const handleOpenSettings = () => {
    setOpenWidget({
      isOpen: true,
      type: EWidgetVariables.USER_SETTING,
      data: { currentUser },
    });
  };

  return (
    <div className="ml-[237px] fixed bottom-0 w-[310px] bg-gray-mode-400 px-1 pb-1">
      <div className="bg-gray-mode-500 rounded-xl shadow-xl">
        {isConnected && <UserMediaControl roomType={selectRoomType} />}
        <div className="relative p-1  group px-[8px]">
          <div className="absolute inset-0 rounded-t-lg transition-opacity duration-300" />

          <div className="flex items-center w-full py-1 rounded-lg transition-all duration-200 relative z-10">
            <DropdownMenu>
              <DropdownMenuTrigger className="w-full focus:ring-0 ring-0 focus:ring-offset-0 border-none flex items-center rounded-md py-0.5 hover:bg-zinc-700/80 transition-colors cursor-pointer">
                <div className="relative pl-[5px]">
                  <UserAvatar
                    src={currentUser.avatar}
                    fallbackName={currentUser.username}
                    className="h-9 w-9 rounded-full  transition-all duration-300 shadow-md"
                  />
                  {isConnected && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-[#23a559] rounded-full border-2 border-[#232428] animate-pulse"></div>
                  )}
                </div>

                <div className="ml-3 overflow-hidden min-w-0">
                  <div className="flex flex-col items-start">
                    <div className="flex space-x-1">
                      <span className="text-[13px] leading-4 font-medium text-zinc-300 truncate drop-shadow-md">
                        {currentUser.username}
                      </span>
                      <span className="pt-0.5">
                        <Icon type={IconTypes.MAIL_VERIFIED} />
                      </span>
                    </div>

                    {isConnected ? (
                      <span className="text-xs text-[#a8b0bf] truncate flex items-center">
                        {selectRoomType === "channel"
                          ? "В голосовом канале"
                          : "Разговаривает с собеседником"}
                      </span>
                    ) : (
                      <span className="text-zinc-400 text-[11px]">
                        Неактивен
                      </span>
                    )}
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="p-0 bg-gray-mode-600 rounded-lg w-[306px] mb-2"
              >
                <UserCardBanner
                  currentUser={currentUser}
                  onSetting={handleOpenSettings}
                />
                <UserCardContent currentUser={currentUser} />
              </DropdownMenuContent>
            </DropdownMenu>

            <div>
              <TooltipAction label="Настройки пользователя" side="top">
                <button
                  className={`p-2 rounded-xl transition-all hover:bg-zinc-700/80 hover:transition-all hover:duration-150 text-white`}
                  onClick={handleOpenSettings}
                >
                  <Settings className="h-5 w-5 text-zinc-400 transition" />
                </button>
              </TooltipAction>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
