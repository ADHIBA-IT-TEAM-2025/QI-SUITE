import { mockAuthUsers, AuthUser } from "../data/mockUsers";

const AUTH_KEY = "qi_auth";

export const mockLogin = (email: string, password: string): AuthUser | null => {
    const user = mockAuthUsers.find(
        (u) => u.email === email && u.password === password
    );

    if (!user) return null;

    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    return user;
};

export function getAuthUser(): AuthUser | null {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
}

export function logout() {
    localStorage.removeItem(AUTH_KEY);
}