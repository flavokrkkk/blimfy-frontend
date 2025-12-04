import { ICurrentUser } from "@/entities/user/types";
import { cn } from "@/shared";
import { Image } from "@/shared/ui/image";
import { Separator } from "@/shared/ui/separator";
import { Pen } from "lucide-react";
import { FC } from "react";

interface IUserAccountSetting {
  currentUser: ICurrentUser;
}

export const UserAccountSetting: FC<IUserAccountSetting> = ({
  currentUser,
}) => {
  const buttonClasses = cn(
    "text-sm px-3 py-1.5 rounded-lg transition-all duration-200 font-medium text-[13px] ease-in-out bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/40 hover:text-indigo-200"
  );
  return (
    <div className="rounded-lg text-zinc-300 space-y-10 max-w-[750px]">
      <div className="space-y-10 text-zinc-400">
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-white mb-6">
            Моя учетная запись
          </h1>
          <div className="bg-gray-mode-100 rounded-xl shadow-xl pb-4">
            <div className="h-[105px] bg-indigo-600 relative rounded-t-xl">
              <div className="absolute -bottom-16 left-4">
                <div className="relative">
                  <Image
                    alt="user-image"
                    src={"/images/blimfy-logo-v2.png"}
                    width={90}
                    height={90}
                    className="rounded-full border-[6px] border-gray-mode-100"
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center px-6 pl-8 py-2">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 invisible"></div>{" "}
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {currentUser.username}
                    </h2>
                    <p className="text-zinc-400">flavor_flav.</p>
                  </div>
                </div>
                <button className="pl-3 pr-4 py-2 text-sm font-medium flex items-center space-x-1.5 rounded-xl bg-gray-mode-700 hover:bg-gray-mode-600 text-zinc-300 hover:text-white transition-colors duration-200">
                  <Pen className="w-4 h-4" />
                  <span className="text-[13px]">Редактировать профиль</span>
                </button>
              </div>
              <div className="space-y-5 pb-6 bg-gray-mode-600 mx-6 p-5 rounded-xl">
                <div className="flex justify-between items-center border-b border-zinc-700 pb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400">
                      Отображаемое Имя
                    </h3>
                    <p className="text-white text-sm">{currentUser.username}</p>
                  </div>
                  <button className={buttonClasses}>Изменить</button>
                </div>

                <div className="flex justify-between items-center border-b border-zinc-700 pb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400">
                      Имя Пользователя
                    </h3>
                    <p className="text-white text-sm">flavor_flav.</p>
                  </div>
                  <button className={buttonClasses}>Изменить</button>
                </div>

                <div className="flex justify-between items-center border-b border-zinc-700 pb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400">
                      Электронная Почта
                    </h3>
                    {currentUser.email ? (
                      <p className="text-white text-sm">{currentUser.email}</p>
                    ) : (
                      <p className="text-white text-sm">
                        Вы ещё не указали адрес электронной почты.
                      </p>
                    )}
                  </div>
                  <button className={buttonClasses}>Добавить</button>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400">
                      Номер Телефона
                    </h3>
                    <p className="text-white">*******8338</p>
                  </div>
                  <button className={buttonClasses}>Показать</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mb-8">
          <h2 className="font-semibold mb-6 text-zinc-300 text-lg">
            Пароль и аутентификация
          </h2>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-zinc-300">Изменить пароль</h3>
              <button className="flex items-center rounded-lg space-x-1 bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/40 hover:text-indigo-200 text-[13px] p-2 px-4 transition-all duration-200 ease-in-out font-medium">
                Изменить пароль
              </button>
            </div>
            <Separator className="bg-zinc-700 rounded-md " />

            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-medium text-zinc-300 mb-1">
                  Приложение Для Аутентификации
                </h3>
                <p className="text-zinc-400 text-[13px]">
                  Подтвердите свою учётную запись, чтобы включить двухфакторную
                  аутентификацию.
                </p>
              </div>
            </div>
            <Separator className="bg-zinc-700 rounded-md " />

            <div>
              <div className="mb-4">
                <h3 className="font-medium text-zinc-300 mb-1">
                  Удаление Учётной Записи
                </h3>
                <p className="text-zinc-400 text-[13px]">
                  Отключив учётную запись, вы в любой момент сможете
                  восстановить её.
                </p>
              </div>
              <div className="flex space-x-3">
                <button className="flex items-center space-x-1 hover:bg-zinc-800 rounded-lg text-rose-500 text-[13px] p-2 px-4 transition-all duration-200 ease-in-out font-medium bg-gray-mode-200">
                  Отключить учётную запись
                </button>
                <button className="flex items-center space-x-1 hover:bg-rose-700 rounded-lg text-white text-[13px] p-2 px-4 transition-all duration-200 ease-in-out font-medium bg-rose-600">
                  Удалить уч. запись
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
