"use client";
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";

export default function UserInfoCard() {
  const [issueDate, setIssueDate] = useState<Date | undefined>();
  const [dueDate, setDueDate] = useState<Date | undefined>();

  const tableData = [
    { id: 1, product: "Macbook Pro 13”", quantity: 1, unitCost: "$1,200", discount: "0%", total: "$1,200" },
    { id: 2, product: "Apple Watch Ultra", quantity: 1, unitCost: "$300", discount: "50%", total: "$150" },
    { id: 3, product: "iPhone 15 Pro Max", quantity: 3, unitCost: "$800", discount: "0%", total: "$2,400" },
  ];

  const handleSave = () => {
    console.log("Saving invoice...");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 lg:p-12">

        <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">    Create Invoice</h2>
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
            <li className="text-sm text-gray-800 dark:text-white/90">Create Invoice </li>
          </ol>
        </nav>
      </div>
      <div className="max-w-[1200px] mx-auto space-y-10">
       

    
        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800 ">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 2xl:gap-x-12">
            <div>
              <Label>Invoice Number</Label>
              <Input type="text" placeholder="Enter invoice number" />
            </div>

            <div>
              <Label>Customer Name</Label>
              <Input type="text" placeholder="Enter customer name" />
            </div>

            <div>
              <Label>Customer Address</Label>
              <Input type="text" placeholder="Enter customer address" />
            </div>

            <div>
              <Label>Payment Condition</Label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                <option value="" disabled>Payment Condition</option>
                <option>Net 7 Days</option>
                <option>Net 15 Days</option>
                <option>Net 30 Days</option>
                <option>Net 60 Days</option>
                <option>Net 90 Days</option>
              </select>
            </div>

       
            <div>
              <Label>Currency</Label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                <option value="" disabled>Select currency</option>
                <option>Euro</option>
                <option>Japanese Yen</option>
                <option>Indian Rupee</option>
                <option>US Dollar</option>
              </select>
            </div>

            <div>
              <Label>Issue Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-left font-normal ${
                      !issueDate && "text-muted-foreground"
                    }`}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {issueDate ? issueDate.toLocaleDateString() : "Select issue date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={issueDate}
                    onSelect={setIssueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label>Due Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-left font-normal ${
                      !dueDate && "text-muted-foreground"
                    }`}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? dueDate.toLocaleDateString() : "Select due date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dueDate}
                    onSelect={setDueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

           <div className="lg:col-span-2 2xl:col-span-3">
              <Label>Additional Info</Label>
              <textarea
                rows={4}
                placeholder="Enter detailed notes or instructions..."
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>
          </div>
        </div>


        <div className="p-6 border  rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800 space-y-8">
       

 
          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 dark:border-white/[0.05] dark:bg-white/[0.03]">
            <div className="max-w-full overflow-x-auto">
              <div className="min-w-[900px]">
                <Table>
                <TableHeader className="border-b border-gray-100 dark:border-white/[0.05] text-left">
  <TableRow>
    <TableCell isHeader className="text-left">S.No.</TableCell>
    <TableCell isHeader className="text-left">Products</TableCell>
    <TableCell isHeader className="text-left">Quantity</TableCell>
    <TableCell isHeader className="text-left">Unit Cost</TableCell>
    <TableCell isHeader className="text-left">Discount</TableCell>
    <TableCell isHeader className="text-left">Total</TableCell>
  </TableRow>
</TableHeader>

                  <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                    {tableData.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.product}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.unitCost}</TableCell>
                        <TableCell>{item.discount}</TableCell>
                        <TableCell className="font-semibold text-gray-800 dark:text-white">
                          {item.total}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 2xl:gap-x-12">
            
                          <div>
                <Label>Product Name </Label>
                <Input type="enter your product name"  />
              </div>
                       <div>
                <Label>Price</Label>
                <Input type="number"  />
              </div>
                       <div>
                <Label>Quantity</Label>
                <Input type="number" />
              </div>
              <div>
                <Label>Discount</Label>
                <Input type="number" />
              </div>

            



            </div>
              <div className="flex justify-end gap-4 mt-6">
              
              <Button size="sm" onClick={handleSave}>Save Product</Button>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 mt-10 gap-4">
            <div />
            <div className="dark:bg-gray-800 p-6 rounded-xl border dark:border-gray-700">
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
            <Button size="sm" variant="outline">Preview Invoice</Button>
            <Button size="sm" onClick={handleSave}>Save Invoice</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
