export const FriendSidebar = () => {
  return (
    <div className="w-[550px] hidden lg:block bg-gray-mode-300 p-3.5 border border-l-zinc-800 border-transparent">
      <div>
        <h2 className="font-semibold text-zinc-300 text-lg">
          Активные контакты
        </h2>
        <div>
          <div className="flex justify-center flex-col items-center mt-6">
            <h2 className="text-sm font-semibold text-zinc-300">
              Пока что тут тихо...
            </h2>
            <p className="text-center text-[13px] text-zinc-400 leading-4 font-medium">
              Если ваш друг начнет чем-то заниматься - например, запустит игру
              или войдет в голосовой чат, - вы увидите это здесь!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
