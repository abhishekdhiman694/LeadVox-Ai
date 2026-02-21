import { SESSION_TTL_MS } from "./session-config";
import { encrypt, decrypt } from "./crypto";

const KEY = "secure_session";

export async function setSession(role: string) {
    const payload = {
        role,
        exp: Date.now() + SESSION_TTL_MS,
    };

    const encrypted = await encrypt(JSON.stringify(payload));
    localStorage.setItem(KEY, JSON.stringify(encrypted));
}

export async function getSession() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;

    try {
        const decrypted = await decrypt(JSON.parse(raw));
        const session = JSON.parse(decrypted);

        if (Date.now() > session.exp) {
            clearSession();
            return null;
        }

        return session;
    } catch {
        clearSession();
        return null;
    }
}

export function clearSession() {
    localStorage.removeItem(KEY);
}
