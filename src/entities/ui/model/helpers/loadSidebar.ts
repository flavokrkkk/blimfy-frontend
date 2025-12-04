export const loadSidebarState = () => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("sidebarHidden");
    return saved === "true";
  }
  return true;
};
