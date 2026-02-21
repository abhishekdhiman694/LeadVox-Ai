export type Role =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "COMPANY"
  | "TEAM"
  | "EMPLOYEE";

export function getDashboardPath(role: Role): string {
  switch (role) {
    case "SUPER_ADMIN":
      return "/super-admin/dashboard";

    case "ADMIN":
      return "/admin/dashboard";

    case "COMPANY":
      return "/company/dashboard";

    case "TEAM":
      return "/teams/dashboard";

    case "EMPLOYEE":
      return "/employee/dashboard";

    default:
      return "/auth/login";
  }
}
