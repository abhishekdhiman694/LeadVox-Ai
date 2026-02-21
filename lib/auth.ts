export type AuthNextStep =
    | "MFA_REQUIRED"
    | "DEVICE_VERIFICATION"
    | "SUCCESS";

export interface LoginResponse {
    nextStep: AuthNextStep;
    role?: "SUPER_ADMIN" | "ADMIN" | "COMPANY" | "TEAM" | "EMPLOYEE";
}
