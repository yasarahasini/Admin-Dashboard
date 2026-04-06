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
  user: {
    image: string;
    name: string;
  };
  date: string;
  price: string;
  category: string;
  status: "Complete" | "Pending";
  orderedit:string;
}

const tableData: Order[] = [
  {
    id: "DE124321",
    user: { image: "/images/user/user-17.jpg", name: "Wilson Gouse" },
    date: "johndoe@gmail.com",
  price: "Software License",
    category: "$18,5034",
    status: "Complete",
    orderedit:"...",
  },
  {
    id: "DE124322",
    user: { image: "/images/user/user-17.jpg", name: "Kierra Franci" },
    date: "kierra@gmail.com",
    price: "Software License",
    category: "$18,50,34",
    status: "Pending",
      orderedit:"...",
  },
  {
    id: "DE124323",
    user: { image: "/images/user/user-17.jpg", name: "Jane Smith" },
    date: "janesmith@gmail.com",
    price: "Software License",
    category: "$18,50,34",
    status: "Complete",
      orderedit:"...",
  },
  {
    id: "DE124324",
    user: { image: "/images/user/user-17.jpg", name: "Chanse Brown" },
    date: "chanse@gmail.com",
    price: "Software License",
    category: "$9,450",
    status: "Pending",
      orderedit:"...",
  },
  {
    id: "DE124325",
    user: { image: "/images/user/user-17.jpg", name: "Terry White" },
    date: "terry@gmail.com",
    price: "Software License",
    category: "$9,450",
    status: "Pending",
      orderedit:"...",
  },
];

export default function BasicTableThree() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] p-4">
        <div className="flex items-center justify-between mb-4">
  <h2 className="text-xl font-semibold">Latest Transactions</h2>
  <input
    type="text"
    placeholder="Search ..."
    className="border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                  Name
                </TableCell>
                <TableCell className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                 Date
                </TableCell>
                <TableCell className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                  Price
                </TableCell>
                <TableCell className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                  Category
                </TableCell>
                <TableCell className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                  Status
                </TableCell>
              </TableRow>
            </TableHeader>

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
                  <TableCell className="px-5 py-4 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <img
                      src={order.user.image}
                      alt={order.user.name}
                      className="w-6 h-6 rounded-full"
                    />
                    {order.user.name}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-theme-sm dark:text-gray-400">
                    {order.date}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-theme-sm dark:text-gray-400">
                    {order.price}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-gray-600 text-theme-sm dark:text-gray-400">
                    {order.category}
                  </TableCell>

                  <TableCell className="px-4 py-3 text-start">
                    <Badge
                      size="sm"
                      color={order.status === "Complete" ? "success" : "warning"}
                    >
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-600 text-theme-sm dark:text-gray-400">
                    {order.orderedit}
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
