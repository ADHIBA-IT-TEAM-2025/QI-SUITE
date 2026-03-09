import { useState } from "react";
import { Link } from "react-router-dom";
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
import Badge from "../../components/ui/badge/Badge";
import { mockUsers, User } from "../../data/mockUsers";

export default function Users() {
    const [users] = useState<User[]>(mockUsers);
    return (
        <>
            <PageMeta title="Users | Qi Suite" description="User management" />
            <PageBreadcrumb
                pageTitle="Users"
                items={[{ label: "Users" }]}
            />
            <div className="space-y-6">
                <ComponentCard
                    title="Users"
                    actions={
                        <Link
                            to="/companies/add"
                            className="px-4 py-2.5 text-sm font-medium text-white bg-[#638140] rounded-xl hover:bg-[#304d2a]"
                        >
                            Add User
                        </Link>
                    }
                >
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
                        <div className="max-w-full overflow-x-auto">
                            <Table>
                                {/* Header */}
                                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                                    <TableRow>
                                        <TableCell isHeader className="px-5 py-3 text-start">
                                            Name
                                        </TableCell>
                                        <TableCell isHeader className="px-5 py-3 text-start">
                                            Email
                                        </TableCell>
                                        <TableCell isHeader className="px-5 py-3 text-start">
                                            Company
                                        </TableCell>
                                        <TableCell isHeader className="px-5 py-3 text-start">
                                            Role
                                        </TableCell>
                                        <TableCell isHeader className="px-5 py-3 text-start">
                                            Status
                                        </TableCell>
                                    </TableRow>
                                </TableHeader>

                                {/* Body */}
                                <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            {/* Name with avatar */}
                                            <TableCell className="px-5 py-4 text-start">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-semibold">
                                                        {user.name.charAt(0)}
                                                    </div>
                                                    <span className="font-medium text-gray-800 dark:text-white/90">
                                                        {user.name}
                                                    </span>
                                                </div>
                                            </TableCell>

                                            {/* Email */}
                                            <TableCell className="px-4 py-3 text-gray-500 text-start">
                                                {user.email}
                                            </TableCell>

                                            {/* Company */}
                                            <TableCell className="px-4 py-3 text-gray-500 text-start">
                                                {user.company}
                                            </TableCell>

                                            {/* Role */}
                                            <TableCell className="px-4 py-3 text-start">
                                                <Badge
                                                    size="sm"
                                                    color={
                                                        user.role === "super_admin"
                                                            ? "error"
                                                            : user.role === "company_admin"
                                                                ? "warning"
                                                                : "success"
                                                    }
                                                >
                                                    {user.role.replace("_", " ")}
                                                </Badge>
                                            </TableCell>

                                            {/* Status */}
                                            <TableCell className="px-4 py-3 text-start">
                                                <Badge
                                                    size="sm"
                                                    color={
                                                        user.status === "active"
                                                            ? "success"
                                                            : "error"
                                                    }
                                                >
                                                    {user.status}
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