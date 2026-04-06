
"use client";
import Link from "next/link";

import { useState } from "react";

const TransactionDetailsPage = () => {
  const [pageName] = useState("Transaction Details");

  const orderItems = [
    {
      id: 1,
      product: "Macbook pro 13”",
      quantity: 1,
      unitCost: 1200,
      discount: 0,
      total: 1200,
    },
    {
      id: 2,
      product: "Apple Watch Ultra",
      quantity: 1,
      unitCost: 300,
      discount: 50,
      total: 150,
    },
    {
      id: 3,
      product: "iPhone 15 Pro Max",
      quantity: 2,
      unitCost: 800,
      discount: 0,
      total: 1600,
    },
    {
      id: 4,
      product: "iPad Pro 3rd Gen",
      quantity: 1,
      unitCost: 900,
      discount: 0,
      total: 900,
    },
  ];

  const orderSummary = {
    subtotal: 3850,
    vat: 385,
    total: 4235,
  };

  const customerDetails = [
    { label: "Name", value: "Mushafrof Chowdhury" },
    { label: "Email", value: "name@example.com" },
    { label: "Phone", value: "Mountain View, CA, 94040" },
    { label: "Phone", value: "+123 456 7890" },
    { label: "Country", value: "United States" },
    { label: "Address", value: "62 Miles Drive St, Newark, NJ 07103, California." },
  ];

  return (
    <main>
      <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
     
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">{pageName}</h2>
            <nav>
              <ol className="flex items-center gap-1.5">
                <li>
              <Link
  href="/"
  className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"
>
                    Home
                    <svg
                      className="stroke-current"
                      width={17}
                      height={16}
                      viewBox="0 0 17 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366"
                        stroke=""
                        strokeWidth={1.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </Link>
                </li>
                <li className="text-sm text-gray-800 dark:text-white/90">{pageName}</li>
              </ol>
            </nav>
          </div>
        </div>

        <div className="space-y-6">
      
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-gray-200 bg-white px-6 py-5 sm:flex-row sm:items-center dark:border-gray-800 dark:bg-white/3">
            <div className="flex flex-col gap-2.5 divide-gray-300 sm:flex-row sm:divide-x dark:divide-gray-700">
              <div className="flex items-center gap-2 sm:pr-3">
                <span className="text-base font-medium text-gray-700 dark:text-gray-400">
                  Order ID : #34834
                </span>
                <span className="bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500 inline-flex items-center justify-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-medium">
                  Completed
                </span>
              </div>
              <p className="text-sm text-gray-500 sm:pl-3 dark:text-gray-400">
                Due date:&nbsp;25 August 2025
              </p>
            </div>
            <div className="flex gap-3">
              <button className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white transition">
                View Receipt
              </button>
              <button className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]">
                Refund
              </button>
            </div>
          </div>

        
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
       
            <div className="lg:col-span-8 2xl:col-span-9">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/3">
                <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90">
                  Order Details
                </h2>
                <div className="overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800">
                  <div className="custom-scrollbar overflow-x-auto">
                    <table className="min-w-full text-left text-sm text-gray-700 dark:border-gray-800">
                      <thead className="bg-gray-50 dark:bg-gray-900">
                        <tr className="border-b border-gray-100 whitespace-nowrap dark:border-gray-800">
                          <th className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                            S. No.
                          </th>
                          <th className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                            Products
                          </th>
                          <th className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                            Quantity
                          </th>
                          <th className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                            Unit Cost
                          </th>
                          <th className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                            Discount
                          </th>
                          <th className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-700 dark:text-gray-400">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white dark:divide-gray-800 dark:bg-white/[0.03]">
                        {orderItems.map((item) => (
                          <tr key={item.id}>
                            <td className="px-5 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                              {item.id}
                            </td>
                            <td className="px-5 py-4 text-sm font-medium whitespace-nowrap text-gray-800 dark:text-white/90">
                              {item.product}
                            </td>
                            <td className="px-5 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                              {item.quantity}
                            </td>
                            <td className="px-5 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                              ${item.unitCost}
                            </td>
                            <td className="px-5 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                              {item.discount}%
                            </td>
                            <td className="px-5 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">
                              ${item.total}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

          
                <div className="flex flex-wrap justify-between sm:justify-end">
                  <div className="mt-6 w-full space-y-1 text-right sm:w-[220px]">
                    <p className="mb-4 text-left text-sm font-medium text-gray-800 dark:text-white/90">
                      Order summary
                    </p>
                    <ul className="space-y-2">
                      <li className="flex justify-between gap-5">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Sub Total</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                          ${orderSummary.subtotal}
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 dark:text-gray-400">Vat (10%):</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                          ${orderSummary.vat}
                        </span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span className="font-medium text-gray-700 dark:text-gray-400">Total</span>
                        <span className="text-lg font-semibold text-gray-800 dark:text-white/90">
                          ${orderSummary.total}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

       
            <div className="space-y-6 lg:col-span-4 2xl:col-span-3">
            
              <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/3">
                <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90">
                  Customer Details
                </h2>
                <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                  {customerDetails.map((item, index) => (
                    <li key={index} className="flex items-start gap-5 py-2.5">
                      <span className="w-1/2 text-sm text-gray-500 sm:w-1/3 dark:text-gray-400">
                        {item.label}
                      </span>
                      <span className="w-1/2 text-sm text-gray-700 sm:w-2/3 dark:text-gray-400">
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            
         <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/3">
  <h2 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90">
    Order History
  </h2>

  <div className="space-y-6">
    {/* Timeline Item */}
    <div className="flex items-start space-x-4">
        <div>
        <p className="font-medium text-gray-800 dark:text-white/90">Checkout Started</p>
        <p className="text-gray-400 dark:text-gray-400 text-sm">via tailadmin.com</p>
      </div>
      <span className="text-gray-500 dark:text-gray-400 text-sm min-w-[90px]">
        12:54, 12th Apr 28
      </span>
    
    </div>

    <div className="flex items-start space-x-4">
      <div>
        <p className="font-medium text-gray-800 dark:text-white/90">Purchased</p>
        <p className="text-gray-400 dark:text-gray-400 text-sm">for US$4,235 via PayPal</p>
      </div>
      <span className="text-gray-500 dark:text-gray-400 text-sm min-w-[90px]">
        12:58, 12th Apr 28
      </span>
      
    </div>

    <div className="flex items-start space-x-4">
      <div>
        <p className="font-medium text-gray-800 dark:text-white/90">Receipt Email Sent</p>
        <p className="text-gray-400 dark:text-gray-400 text-sm">Receipt #1734535</p>
      </div>
      <span className="text-gray-500 dark:text-gray-400 text-sm min-w-[90px]">
        12:58, 12th Apr 28
      </span>
      
    </div>
     <div className="flex space-x-2">
        <button className="px-3 py-1 text-sm font-medium text-white bg-blue-500 rounded hover:bg-blue-600">
          Resend
        </button>
        <button className="px-3 py-1 text-sm font-medium text-white bg-green-500 rounded hover:bg-green-600">
          Forward
        </button>
        <button className="px-3 py-1 text-sm font-medium text-white bg-gray-500 rounded hover:bg-gray-600">
          Preview
        </button>
      </div>
  </div>
</div>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TransactionDetailsPage;
