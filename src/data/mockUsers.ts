export type UserRole = "super_admin" | "company_admin" | "company_user";

export interface AuthUser {
    email: string;
    password: string;
    role: UserRole;
    name: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    company: string;
    status: "active" | "inactive";
}

export const mockAuthUsers: AuthUser[] = [
    {
        email: "super@qi.com",
        password: "123456",
        role: "super_admin",
        name: "Super Admin",
    },
    {
        email: "admin@qi.com",
        password: "123456",
        role: "company_admin",
        name: "Company Admin",
    },
    {
        email: "user@qi.com",
        password: "123456",
        role: "company_user",
        name: "Company User",
    },
];

export const mockUsers: User[] = [
    {
        id: "1",
        name: "Super Admin",
        email: "super@qi.com",
        role: "super_admin",
        company: "Qi Suite",
        status: "active",
    },
    {
        id: "2",
        name: "Company Admin",
        email: "admin@qi.com",
        role: "company_admin",
        company: "Acme Corp",
        status: "active",
    },
    {
        id: "3",
        name: "Company User",
        email: "user@qi.com",
        role: "company_user",
        company: "Acme Corp",
        status: "active",
    },
];