const enc = new TextEncoder();
const dec = new TextDecoder();

/**
 * ⚠️ This passphrase is ONLY for frontend session marker encryption.
 * It is NOT an auth key and NOT a security boundary.
 */
const PASSPHRASE = "frontend-session-marker-v1";

/**
 * Derive a valid 256-bit AES key using SHA-256
 */
async function getKey() {
    const hash = await crypto.subtle.digest(
        "SHA-256",
        enc.encode(PASSPHRASE)
    );

    return crypto.subtle.importKey(
        "raw",
        hash, // ✅ 256-bit key
        { name: "AES-GCM" },
        false,
        ["encrypt", "decrypt"]
    );
}

export async function encrypt(data: string) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await getKey();

    const encrypted = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        key,
        enc.encode(data)
    );

    return {
        iv: Array.from(iv),
        data: Array.from(new Uint8Array(encrypted)),
    };
}

export async function decrypt(payload: any) {
    const key = await getKey();

    const decrypted = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: new Uint8Array(payload.iv) },
        key,
        new Uint8Array(payload.data)
    );

    return dec.decode(decrypted);
}
