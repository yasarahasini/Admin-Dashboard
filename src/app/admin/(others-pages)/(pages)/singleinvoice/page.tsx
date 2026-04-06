"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";

export default function UserInfoCard() {
  const tableData = [
    { id: 1, product: "Macbook Pro 13”", quantity: 1, unitCost: "$1,200", discount: "0%", total: "$1,200" },
    { id: 2, product: "Apple Watch Ultra", quantity: 1, unitCost: "$300", discount: "50%", total: "$150" },
    { id: 3, product: "iPhone 15 Pro Max", quantity: 3, unitCost: "$800", discount: "0%", total: "$1,600" },
    { id: 4, product: "iPad Pro 3rd Gen", quantity: 1, unitCost: "$900", discount: "0%", total: "$900" },
  ];

  const handleSave = () => {
    console.log("Print invoice!");
  };

  return (
    <div className="min-h-screen bg-gray-30 dark:bg-gray-900 p-6 lg:p-12">
       <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">   Invoice</h2>
        <nav>
          <ol className="flex items-center gap-1.5">
            <li>
              <a className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400" href="index.html">
                Home
                <svg className="stroke-current" width="17" height="16" viewBox="0 0 17 16" fill="none">
                  <path d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366" stroke="" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
            <li className="text-sm text-gray-800 dark:text-white/90"> Invoice </li>
          </ol>
        </nav>
      </div>
      <div className="max-w-[1200px] mx-auto space-y-10">
       

        <div className="p-6 border  rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800  space-y-8">
  <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Invoice</h2>
        
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div>
              <Label className="font-semibold">From</Label>
              <p>Pimjo LLC</p>
              <p>1280, Clair Street</p>
              <p>Massachusetts, New York - 02543</p>
              <p className="mt-2"><Label>Issued On</Label> 11 March, 2027</p>
            </div>

            <div>
              <Label className="font-semibold">To</Label>
              <p>Albert Ward</p>
              <p>355, Shobe Lane</p>
              <p>Colorado, Fort Collins - 80543</p>
              <p className="mt-2"><Label>Due On</Label> 16 March, 2027</p>
            </div>
          </div>

        
          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 dark:border-white/[0.05] dark:bg-white/[0.03]">
            <div className="max-w-full overflow-x-auto">
              <div className="min-w-[900px]">
                <Table>
                  <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                    <TableRow>
                      <TableCell className="text-left" isHeader>S.No.#</TableCell>
                      <TableCell className="text-left" isHeader>Products</TableCell>
                      <TableCell className="text-left" isHeader>Quantity</TableCell>
                      <TableCell  className="text-left" isHeader>Unit Cost</TableCell>
                      <TableCell className="text-left" isHeader>Discount</TableCell>
                      <TableCell  className="text-left" isHeader>Total</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                    {tableData.map(item => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.product}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.unitCost}</TableCell>
                        <TableCell>{item.discount}</TableCell>
                        <TableCell className="font-semibold text-gray-800 dark:text-white">{item.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

     
          <div className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-4">
            <div /> 
            <div className=" dark:bg-gray-800 p-6 rounded-xl  dark:border-gray-700">
              <h3 className="text-xl  text-gray-800 dark:text-white mb-4">Order Summary</h3>
              <div className="flex justify-between mb-2 text-gray-600 dark:text-gray-300">
                <span>Sub Total</span>
                <span>$3,850</span>
              </div>
              <div className="flex justify-between mb-2 text-gray-600 dark:text-gray-300">
                <span>VAT (10%)</span>
                <span>$385</span>
              </div>
              <div className="flex justify-between text-lg  text-gray-900 dark:text-white border-t pt-3 mt-3">
                <span>Total</span>
                <span>$4,235</span>
              </div>
            </div>
          </div>

        
          <div className="flex justify-end gap-4 mt-6">
            <Button size="sm" variant="outline">Proceed to Payment</Button>
            <Button size="sm" onClick={handleSave}>Print</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
