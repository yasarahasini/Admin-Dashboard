"use client";
import React from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "../ui/table";
import Badge from "../ui/badge/Badge";
import Image from "next/image";
import { MoreVertical } from "lucide-react";
interface Order {
  id: number;
  user: {
    image: string;
    name: string;
  };
  team: {
    images: string[];
    role: string;
  };
  status: string;
}

const tableData: Order[] = [
  {
    id: 1,
    user: { image: "/images/user/user-17.jpg", name: "Wilson Gouse" },
    team: { images: ["/images/user/user-22.jpg"], role: "Grow your brand by..." },
    status: "Active",
  },
  {
    id: 2,
    user: { image: "/images/user/user-18.jpg", name: "Terry Franci" },
    team: { images: ["/images/user/user-25.jpg"], role: "Grow your brand by..." },
    status: "Pending",
  },
  {
    id: 3,
    user: { image: "/images/user/user-17.jpg", name: "Zain Geidt" },
    team: { images: ["/images/user/user-27.jpg"], role: "Grow your brand by..." },
    status: "Active",
  },
  {
    id: 4,
    user: { image: "/images/user/user-20.jpg", name: "Alena Franci" },
    team: { images: ["/images/user/user-28.jpg"], role: "Grow your brand by..." },
    status: "Cancel",
  },
  {
    id: 5,
    user: { image: "/images/user/user-21.jpg", name: "Jocelyn Kenter" },
    team: { images: ["/images/user/user-31.jpg"], role: "Grow your brand by..." },
    status: "Active",
  },
];

export default function BasicTableFour() {
  return (
     <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] p-4">
      {/* More options icon - top right */}
      <button
        type="button"
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 focus:outline-none"
        aria-label="More options"
      >
        <MoreVertical className="w-5 h-5 text-gray-500" />
      </button>

      {/* Title */}
      <h2 className="text-xl font-semibold mb-4">Featured Campaigns</h2>

      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[900px]">
          <Table>
  <TableHeader className="border-b border-gray-100 ">
    <TableRow>
      <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Creator</TableCell>
      <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Campaign</TableCell>
      <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Status</TableCell>
    </TableRow>
  </TableHeader>

  <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
    {tableData.map((order) => (
      <TableRow key={order.id}>
        <TableCell className="text-start px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 overflow-hidden rounded-full">
              <Image width={40} height={40} src={order.user.image} alt={order.user.name} />
            </div>
            <span className="font-medium text-gray-800 dark:text-white/90">{order.user.name}</span>
          </div>
        </TableCell>

        <TableCell className="text-start px-4 py-3">
          <div className="flex -space-x-2 items-center">
            {order.team.images.map((img, idx) => (
              <div key={idx} className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900">
                <Image width={24} height={24} src={img} alt={`Team member ${idx + 1}`} className="w-full" />
              </div>
            ))}
            <span className="ml-2 text-xs text-gray-400">{order.team.role}</span>
          </div>
        </TableCell>

        <TableCell className="text-start px-4 py-3">
          <Badge
            size="sm"
            color={
              order.status === "Active" ? "success" : order.status === "Pending" ? "warning" : "error"
            }
          >
            {order.status}
          </Badge>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>

        </div>
      </div>
    </div>
  );
}
