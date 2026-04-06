import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

import Badge from "../ui/badge/Badge";
import Image from "next/image";

interface Order {
  id: number;
  user: {
    
    name: string;
    role: string;
  };
  projectName: string;
  team: {
    images: string[];
  };
  cr: string;
  budget: string;
}


const tableData: Order[] = [
  {
    id: 1,
    user: {
    
      name: "TailGrids",
      role: "",
    },
    projectName: "Agency Website",
    team: {
      images: [
        "/images/user/user-22.jpg",
       
      ],
    },
    budget: "3.9K",
    cr: "Dashboard",
  },
  {
    id: 2,
    user: {
     
      name: "GrayGrids",
      role: "",
    },
    projectName: "Technology",
    team: {
      images: ["/images/user/user-25.jpg",],
    },
    budget: "24.9K",
    cr: "Dashboard",
  },
  {
    id: 3,
    user: {
     
      name: "Uideck",
      role: "",
    },
    projectName: "Blog Writing",
    team: {
      images: ["/images/user/user-27.jpg"],
    },
    budget: "12.7K",
    cr: "Dashboard",
  },
  {
    id: 4,
    user: {
     
      name: "FormBold",
      role: "",
    },
    projectName: "Social Media",
    team: {
      images: [
        "/images/user/user-28.jpg",
      
      ],
    },
    budget: "2.8K",
    cr: "Dashboard",
  },
  {
    id: 5,
    user: {
     
      name: "NextAdmin",
      role: "",
    },
    projectName: "Website",
    team: {
      images: [
        "/images/user/user-31.jpg",
       
      ],
    },
    budget: "4.5K",
    cr: "Dashboard",
  },
];

export default function BasicTableFive() {
  return (
    <div>
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
       
        <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
       
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
            
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                 Product
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Category
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                 Country
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  CR
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Value
                </TableCell>
              </TableRow>
            </TableHeader>

           
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
         
              {tableData.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3">
                      
                      <div>
                        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {order.user.name}
                        </span>
                        <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                          {order.user.role}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {order.projectName}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex -space-x-2">
                      {order.team.images.map((teamImage, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
                        >
                          <Image
                            width={24}
                            height={24}
                            src={teamImage}
                            alt={`Team member ${index + 1}`}
                            className="w-full"
                          />
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color={
                        order.cr === "Active"
                          ? "success"
                          : order.cr === "Pending"
                          ? "warning"
                          : "error"
                      }
                    >
                      {order.cr}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
                    {order.budget}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
    
    </div>
  );
}
