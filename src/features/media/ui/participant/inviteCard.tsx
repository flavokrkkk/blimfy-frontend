import { Image } from "@/shared/ui/image";

const InviteCard = ({ style }: { style?: Record<string, string | number> }) => {
  return (
    <div
      style={style}
      className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-900/80 to-indigo-900/40 rounded-xl p-6 shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>

      <div className="absolute inset-0 flex items-center justify-center opacity-15 group-hover:opacity-25 transition-opacity duration-500">
        <Image
          src="/cup.svg"
          alt="Decorative cup"
          width={350}
          height={350}
          className="object-contain pointer-events-none transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      <div className="relative z-10 flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-indigo-600/10 backdrop-blur-sm border-2 border-indigo-400/50 group-hover:border-indigo-300/70 transition-all duration-300 shadow-lg">
        <div className="relative">
          <div className="w-6 md:w-8 h-1 bg-white rounded-full"></div>
          <div className="h-6 w-1 md:h-8 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        <div className="absolute inset-0 rounded-full opacity-0 cursor-pointer group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-300/40 via-transparent to-transparent"></div>
      </div>
    </div>
  );
};

export default InviteCard;
