import { useState } from "react";
import { mockCompanies, Company } from "../../data/mockCompanies";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import PageMeta from "../../components/common/PageMeta";
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge.tsx";
import { Link } from "react-router-dom";

export default function Companies() {
    const [companies] = useState<Company[]>(mockCompanies);
    return (
        <>
            <PageMeta
                title="Companies | Qi Suite"
                description="Company management page"
            />
            <PageBreadcrumb
                pageTitle="Companies"
                items={[
                    { label: "Companies" }
                ]}
            />


            <div className="space-y-6">
                <ComponentCard
                    title="Companies"
                    actions={
                        <Link
                            to="/companies/add"
                            className="px-4 py-2.5 text-sm font-medium text-white bg-[#638140] rounded-xl hover:bg-[#304d2a]"
                        >
                            Add Company
                        </Link>
                    }
                >
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                        <div className="max-w-full overflow-x-auto">
                            <Table>
                                {/* Table Header */}
                                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                    <TableRow>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Name
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Industry
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Team
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Location
                                        </TableCell>
                                        <TableCell
                                            isHeader
                                            className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                                        >
                                            Status
                                        </TableCell>
                                    </TableRow>
                                </TableHeader>

                                {/* Table Body */}
                                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                    {companies.map((company) => (
                                        <TableRow key={company.id}>
                                            {/* Company Name + Avatar */}
                                            <TableCell className="px-5 py-4 sm:px-6 text-start">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-semibold">
                                                        {company.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                                            {company.name}
                                                        </span>
                                                        <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                                                            {company.industry}
                                                        </span>
                                                    </div>
                                                </div>
                                            </TableCell>

                                            {/* Industry */}
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                {company.industry}
                                            </TableCell>

                                            {/* Team (placeholder avatars to keep design) */}
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                <div className="flex -space-x-2">
                                                    {[1, 2, 3].map((_, index) => (
                                                        <div
                                                            key={index}
                                                            className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
                                                        >
                                                            <img
                                                                width={24}
                                                                height={24}
                                                                src="/images/user/user-22.jpg"
                                                                alt="Team"
                                                                className="w-full h-full"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </TableCell>

                                            {/* Location */}
                                            <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                                                    {company.location}
                                            </TableCell>

                                            {/* Status */}
                                            <TableCell className="px-4 py-3 text-theme-sm dark:text-gray-400">
                                                <Badge
                                                    size="sm"
                                                    color={
                                                        company.status === "active"
                                                            ? "success"
                                                            : company.status === "inactive"
                                                                ? "warning"
                                                                : "error"
                                                    }
                                                >
                                                    {company.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </ComponentCard>
            </div>
        </>
    );
}
