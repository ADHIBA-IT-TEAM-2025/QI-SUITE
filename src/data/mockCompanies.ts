export interface Company {
    id: string;
    name: string;
    industry: string;
    location: string;
    status: "active" | "inactive";
}

export const mockCompanies: Company[] = [
    {
        id: "1",
        name: "Acme Manufacturing",
        industry: "Automotive",
        location: "Germany",
        status: "active",
    },
    {
        id: "2",
        name: "Global Tech",
        industry: "Electronics",
        location: "USA",
        status: "active",
    },
    {
        id: "3",
        name: "Precision Parts Ltd",
        industry: "Aerospace",
        location: "UK",
        status: "inactive",
    },
    {
        id: "4",
        name: "Nova Plastics",
        industry: "Manufacturing",
        location: "Canada",
        status: "active",
    },
    {
        id: "5",
        name: "Skyline Components",
        industry: "Aerospace",
        location: "France",
        status: "inactive",
    },
];