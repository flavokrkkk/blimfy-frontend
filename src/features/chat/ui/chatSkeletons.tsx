export const ChatSkeletons = () => {
  return (
    <>
      <div className="flex items-start gap-2 p-4 ">
        <div className="w-10 h-10 rounded-full bg-zinc-700" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-32 h-4 rounded-md bg-zinc-700" />
            <div className="w-20 h-4 rounded-md bg-zinc-800" />
          </div>
          <div className="space-y-2">
            <div className="w-3/4 h-4 rounded-md bg-zinc-700/50" />
            <div className="w-4/4 h-4 rounded-md bg-zinc-700/50" />
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 p-4">
        <div className="w-10 h-10 rounded-full bg-zinc-700" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-32 h-4 rounded-md bg-zinc-700" />
            <div className="w-16 h-4 rounded-md bg-zinc-800" />
          </div>
          <div className="space-y-2">
            <div className="flex space-x-2 ">
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
            </div>
            <div className="flex space-x-2">
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 p-4">
        <div className="w-10 h-10 rounded-full bg-zinc-700" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-24 h-4 rounded-md bg-zinc-700" />

            <div className="w-20 h-4 rounded-md bg-zinc-800" />
          </div>
          <div className="space-y-2">
            <div className="flex space-x-2">
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
              <div className="w-1/2 h-4 rounded-md bg-zinc-700/50" />
            </div>
            <div className="w-[300px] h-[200px] rounded-lg bg-zinc-700/50 mt-4" />
          </div>
        </div>
      </div>
    </>
  );
};
