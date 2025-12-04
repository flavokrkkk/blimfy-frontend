import { cn } from "@/shared";
import { personalNavigates } from "../libs/personalNavigates";
import { NavLink } from "react-router-dom";

export const PersonalNavigate = () => {
  return (
    <div className="rounded-lg shadow-sm">
      <nav className="space-y-0.5">
        {personalNavigates.map((navigate) => (
          <NavLink
            key={navigate.id}
            to={navigate.route}
            className={({ isActive }) =>
              cn(
                "flex items-center px-2.5 py-2 text-sm font-medium group rounded-lg hover:bg-gray-mode-500 transition-colors",
                isActive
                  ? "bg-gray-mode-200 text-white shadow-2xl"
                  : "text-zinc-400"
              )
            }
          >
            {navigate.icon}
            <span className=" group-hover:text-white">{navigate.title}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
