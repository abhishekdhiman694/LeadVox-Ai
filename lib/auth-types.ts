export type Role =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "COMPANY"
  | "TEAM"
  | "EMPLOYEE";

export interface MeResponse {
  id: string;
  role: Role;
  tenantType: "PLATFORM" | "REGION" | "COMPANY";
}
