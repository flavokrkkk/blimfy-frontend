export const enum EMatchPathnameVariables {
  ME_SIDE = "me_side",
  SERVER_SIDE = "server_side",
}

export const matchPath = (
  pathname: string
): EMatchPathnameVariables | boolean => {
  const serverMatch =
    /^\/channels\/[^@][^/]*(\/|$)/.test(pathname) &&
    EMatchPathnameVariables.SERVER_SIDE;

  const meMatch =
    /^\/channels\/@me(\/|$)/.test(pathname) && EMatchPathnameVariables.ME_SIDE;

  return serverMatch || meMatch;
};
