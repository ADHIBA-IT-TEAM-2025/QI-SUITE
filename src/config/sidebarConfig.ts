import { UserRole } from "../data/mockUsers";

export interface SidebarItem {
    label: string;
    path: string;
    icon: string;
}

export interface SidebarSection {
    title: string;
    items: SidebarItem[];
}

export const sidebarByRole: Record<UserRole, SidebarSection[]> = {
    super_admin: [
        {
            title: "Dashboard",
            items: [
                { label: "Dashboard", path: "/dashboard", icon: "dashboard" },
            ],
        },
        {
            title: "Company Management",
            items: [
                { label: "Companies", path: "/companies", icon: "company" },
                { label: "Users", path: "/users", icon: "users" },
            ],
        },
        {
            title: "Settings",
            items: [
                { label: "Settings", path: "/settings", icon: "settings" },
            ],
        },
    ],

    company_admin: [
        {
            title: "Dashboard",
            items: [
                { label: "Dashboard", path: "/dashboard", icon: "dashboard" },
            ],
        },
        {
            title: "Audit Management",
            items: [
                { label: "Audit", path: "/audit", icon: "audit" },
                { label: "Deviation", path: "/deviation", icon: "deviation" },
                { label: "Inspection", path: "/inspection", icon: "inspection" },
                { label: "FAI", path: "/fai", icon: "fai" },
                { label: "NC Management", path: "/nc", icon: "nc" },
                { label: "Action Plan", path: "/action-plan", icon: "action" },
                { label: "Scorecard", path: "/supplier-scorecard", icon: "scorecard" },
            ],
        },
        {
            title: "Administration",
            items: [
                { label: "Users", path: "/users", icon: "users" },
                { label: "Settings", path: "/settings", icon: "settings" },
            ],
        },
    ],

    company_user: [
        {
            title: "Dashboard",
            items: [
                { label: "Dashboard", path: "/dashboard", icon: "dashboard" },
            ],
        },
        {
            title: "Audit",
            items: [
                { label: "Audit", path: "/audit", icon: "audit" },
                { label: "Deviation", path: "/deviation", icon: "deviation" },
                { label: "Inspection", path: "/inspection", icon: "inspection" },
                { label: "FAI", path: "/fai", icon: "fai" },
            ],
        },
    ],
};