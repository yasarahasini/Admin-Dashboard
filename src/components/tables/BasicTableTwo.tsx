"use client";
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

import Badge from "../ui/badge/Badge";

interface Order {
  id: string;
  name: string;
  email: string;
  product: string;
  value: string;
  closeDate: string;
  status: "Complete" | "Pending";
  action: "delete";
}

const tableData: Order[] = [
  {
    id: "DE124321",
    name: "John Doe",
    email: "johndoe@gmail.com",
    product: "Software License",
    value: "$18,5034",
    closeDate: "2024-06-15",
    status: "Complete",
    action: "delete",
  },
  {
    id: "DE124321",
    name: "Kierra Franci",
    email: "kierra@gmail.com",
    product: "Software License",
    value: "$18,50,34",
    closeDate: "2024-07-01",
    status: "Pending",
    action: "delete",
  },
  {
    id: "DE124321",
    name: "Emerson Workman",
    email: "janesmith@gmail.com",
    product: "Software License",
    value: "$18,50,34",
    closeDate: "2024-06-15",
    status: "Complete",
    action: "delete",
  },
  {
    id: "DE124321",
    name: "Chance Philips",
    email: "chanse@gmail.com",
    product: "Software License",
    value: "$9,450",
    closeDate: "2024-06-15",
    status: "Pending",
    action: "delete",
  },
  {
    id: "DE124321",
    name: "Terry Geidt",
    email: "terry@gmail.com",
    product: "Software License",
    value: "$9,450",
    closeDate: "2024-06-15",
    status: "Pending",
    action: "delete",
  },
];

export default function BasicTableTwo() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === tableData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(tableData.map((item) => item.id));
    }
  };

  return (
   <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] p-4">

  <div className="flex items-center justify-between mb-4">
  <h2 className="text-xl font-semibold">Recent Orders</h2>
  <input
    type="text"
    placeholder="Search..."
    className="border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
           
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  <input
                    type="checkbox"
                    checked={
                      selectedIds.length === tableData.length &&
                      tableData.length > 0
                    }
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300 cursor-pointer"
                  />
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Deal ID
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Customer
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Product/Service
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Deal Value
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Close Date
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {tableData.map((order) => (
                <TableRow
                  key={order.id}
                  className={`${
                    selectedIds.includes(order.id)
                      ? "bg-gray-50 dark:bg-white/[0.06]"
                      : ""
                  }`}
                >
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(order.id)}
                      onChange={() => toggleSelect(order.id)}
                      className="rounded border-gray-300 cursor-pointer"
                    />
                  </TableCell>

                  <TableCell className="px-5 py-4 text-gray-700 dark:text-gray-300">
                    {order.id}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex flex-col">
                      <span className="font-medium">{order.name}</span>
                      <span className="text-xs text-gray-400">
                        {order.email}
                      </span>
                    </div>
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-start text-theme-sm dark:text-gray-400">
                    {order.product}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-start text-theme-sm dark:text-gray-400">
                    {order.value}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-start text-theme-sm dark:text-gray-400">
                    {order.closeDate}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-start">
                    <Badge
                      size="sm"
                      color={
                        order.status === "Complete"
                          ? "success"
                          : order.status === "Pending"
                          ? "warning"
                          : "error"
                      }
                    >
                      {order.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-theme-sm dark:text-gray-400">
                    <button className="text-red-500 hover:underline">
                      {order.action}
                    </button>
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
