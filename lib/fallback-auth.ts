export interface FallbackUser {
    email: string;
    password: string;
    role: "SUPER_ADMIN" | "ADMIN" | "TEAM" | "EMPLOYEE" | "COMPANY";
}

export const FALLBACK_USERS: FallbackUser[] = [
    {
        email: "superadmin@platform.com",
        password: "SuperAdmin@123",
        role: "SUPER_ADMIN",
    },
    {
        email: "admin@platform.com",
        password: "Admin@123",
        role: "ADMIN",
    },
    {
        email: "teams@platform.com",
        password: "Teams@123",
        role: "TEAM",
    },
    {
        email: "employee@platform.com",
        password: "Employee@123",
        role: "EMPLOYEE",
    },
    {
        email: "company@platform.com",
        password: "company@123",
        role: "COMPANY",
    },
];
