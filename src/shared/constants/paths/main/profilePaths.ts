const ROOT = "perfil";

export const ProfilePaths = {
  ROOT,
  VIEW: ":username",    // /perfil/:username  (param)
} as const;

type ProfilePathsKey = keyof typeof ProfilePaths;

export const CompleteProfilePaths: Record<ProfilePathsKey, string> =
  Object.fromEntries(
    Object.entries(ProfilePaths).map(([key, value]) => {
      if (key === "ROOT") return [key, `/${ROOT}`];
      return [key, `/${ROOT}/${value}`];
    })
  ) as Record<ProfilePathsKey, string>;

/** helper para criar a URL visível com @ */
export const profileViewPath = (username = "") =>
  `/${ROOT}/@${encodeURIComponent(username)}`;

export default {
  ProfilePaths,
  CompleteProfilePaths,
  profileViewPath,
};