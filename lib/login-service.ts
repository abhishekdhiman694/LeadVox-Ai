import { api } from "./api";
import { FALLBACK_USERS } from "./fallback-auth";

const timeout = (ms: number) =>
    new Promise((_, r) => setTimeout(() => r(new Error("timeout")), ms));

export async function loginWithFallback(email: string, password: string) {
    try {
        const res: any = await Promise.race([
            api.post("/auth/login", { email, password }),
            timeout(Number(process.env.NEXT_PUBLIC_LOGIN_TIMEOUT)),
        ]);

        return { source: "API", data: res.data };
    } catch { }

    if (process.env.NEXT_PUBLIC_ENABLE_FALLBACK_LOGIN !== "true") {
        throw new Error("Login service unavailable");
    }

    const user = FALLBACK_USERS.find(
        (u) => u.email === email && u.password === password
    );

    if (!user) throw new Error("Invalid credentials");

    return {
        source: "FALLBACK",
        data: { role: user.role, requiresOtp: true },
    };
}
