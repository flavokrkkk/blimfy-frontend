import { Image } from "@/shared/ui/image";

export const FallbackChannel = () => {
  return (
    <div className="bg-gray-mode-100 w-full h-full flex flex-col justify-center items-center text-white overflow-hidden px-4 space-y-6">
      <div className="relative animate-scale-in animate-fade-in">
        <div>
          <Image
            alt="Blimfy Logo"
            src="/images/blimfy-logo.png"
            className="w-16 h-16 md:w-20 md:h-20 animate-bounce transition-all duration-1000 delay-150"
          />
        </div>
      </div>

      <p className="mt-4 text-sm md:text-sm text-zinc-400 text-center max-w-[18rem] animate-fade-in animate-delay-200 animate-wiggle">
        Объединяй друзей, делись идеями, создавай с Blimfy!
      </p>
    </div>
  );
};
