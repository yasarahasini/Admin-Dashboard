"use client"
import { Download, Eye } from "lucide-react";
import Image from "next/image";
import React, { useState,  } from "react";





const InvoicesTable = () => {

 
  const [sortBy, setSortBy] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

 
  const [invoices, ] = useState([
    {  task: {
      image: "/images/task/pdf.svg",
    
    },id: 1, name: 'Invoice #012-May 2024', date: 'May 01,2024', price: '$120', plan: 'Starter Plan', status: 'Paid'  },
    {  user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    },id: 2, name: 'Invoice #013-May 2024', date: 'May 02,2024', price: '$120', plan: 'Starter Plan', status: 'Unpaid'  },
    {  user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    },id: 3, name: 'Invoice #014-May 2024', date: 'May 03,2024', price: '$120', plan: 'Starter Plan', status: 'Draft'  },
    { user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    }, id: 4, name: 'Invoice #015-May 2024', date: 'May 04,2024', price: '$120', plan: 'Starter Plan', status: 'Paid'  },
    { user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    }, id: 5, name: 'Invoice #016-May 2024', date: 'May 05,2024', price: '$120', plan: 'Starter Plan', status: 'Unpaid'   },
    {  user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    },id: 6, name: 'Invoice #017-May 2024', date: 'May 06,2024', price: '$120', plan: 'Starter Plan', status: 'Draft'  },
    { user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    },id: 7, name: 'Invoice #018-May 2024', date: 'May 07,2024', price: '$120', plan: 'Starter Plan', status: 'Paid'  },
    {  user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    },id: 8, name: 'Invoice #019-May 2024', date: 'May 08,2024', price: '$120', plan: 'Starter Plan', status: 'Unpaid'  },
    { user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    }, id: 9, name: 'Invoice #020-May 2024', date: 'May 09,2024', price: '$120', plan: 'Starter Plan', status: 'Draft'  },
    {  user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    },id: 10, name: 'Invoice #021-May 2024', date: 'May 10,2024', price: '$120', plan: 'Starter Plan', status: 'Paid'   },
    { user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    }, id: 11, name: 'Invoice #022-May 2024', date: 'May 11,2024', price: '$120', plan: 'Starter Plan', status: 'Unpaid' },
    { user: {
      image: "/images/user/user-17.jpg",
      name: "Wilson Gouse",
    }, id: 12, name: 'Invoice #023-May 2024', date: 'May 12,2024', price: '$120', plan: 'Starter Plan', status: 'Draft'  },
  ]);

  const filteredAndSortedInvoices = invoices
   
    .sort((a, b) => {
      const direction = sortDirection === 'asc' ? 1 : -1;
      
      if (sortBy === 'date') {
       
        return direction * (a.date.localeCompare(b.date));
      }
      
    
      
   
      return 0;
    });

  const totalPages = Math.ceil(filteredAndSortedInvoices.length / itemsPerPage);
  const paginatedInvoices = filteredAndSortedInvoices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const visiblePages = () => {
    const pages = [];
    const totalVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(totalVisible / 2));
    const endPage = Math.min(totalPages, startPage + totalVisible - 1);
    
    if (endPage - startPage + 1 < totalVisible) {
      startPage = Math.max(1, endPage - totalVisible + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };
const goToPage = (page: number) => setCurrentPage(page);
const nextPage = () => setCurrentPage((prev: number) => Math.min(prev + 1, totalPages));
const previousPage = () => setCurrentPage((prev: number) => Math.max(prev - 1, 1));




  const handleSort = (column:string) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
  };


  const getStatusBadgeClass = (status:string) => {
    const baseClasses = "text-theme-xs rounded-full px-2 py-0.5 font-medium";
    switch (status) {
      case 'Paid':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-400`;
      case 'Unpaid':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-400`;
      case 'Draft':
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-500/15 dark:text-gray-400`;
      default:
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-400`;
    }
  };






  const handleDownload = () => {
    console.log('Download invoices:', );

  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
 
      <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Invoices
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Your most recent invoices list
          </p>
        </div>
        <div className="flex gap-3.5">


   
        

          <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
            <button 
              onClick={handleDownload}
              className="shadow-theme-xs flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-[11px] text-sm font-medium text-gray-700 sm:w-auto dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            >
               <Download className="h-5 w-5 text-gray-600" />
              Download
            </button>
          </div>
        </div>
      </div>

      <div className="custom-scrollbar overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
          
              <th className="p-4 whitespace-nowrap">
                <div className="flex w-full cursor-pointer items-center justify-between">
                  <div className="flex items-center gap-3">
                    <label className="flex cursor-pointer items-center text-sm font-medium text-gray-700 select-none dark:text-gray-400">
                     
                    </label>
                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">
                      Name
                    </p>
                  </div>
                </div>
              </th>

        
              <th 
                className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400" 
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">
                    Date
                  </p>
                  <span className="text-gray-400">
                    {sortBy === 'date' && (sortDirection === 'asc' ? '' : '')}
                  </span>
                </div>
              </th>

         
              <th className="p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400">
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">
                    Price
                  </p>
                </div>
              </th>

              <th className="p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400">
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">
                    Plan
                  </p>
                </div>
              </th>
 <th className="p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400">
                Status
              </th>
              <th 
                className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400"
                onClick={() => handleSort('action')}
              >
                <div className="flex items-center gap-3">
                  <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">
                    Action
                  </p>
                 
                </div>
              </th>

     
             

              
            </tr>
          </thead>
          <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
            {paginatedInvoices.map((invoice) => (
              <tr key={invoice.id} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
               <td className="p-4 whitespace-nowrap">
 
<div className="group flex items-center gap-3">
  <Image
    src={invoice.task?.image || "/images/task/pdf.svg"}
    alt={invoice.task?.name || ""}
    width={40}
    height={40}
    className="h-10 w-10 rounded-full object-cover"
  />
  <p className="text-theme-xs font-medium text-gray-700 group-hover:underline dark:text-gray-400">
    {invoice.name}
  </p>
</div>

</td>

                <td className="p-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                    {invoice.date}
                  </span>
                </td>
                <td className="p-4 whitespace-nowrap">
                  <p className="text-sm text-gray-700 dark:text-gray-400">
                    {invoice.price}
                  </p>
                </td>
                <td className="p-4 whitespace-nowrap">
                  <p className="text-sm text-gray-700 dark:text-gray-400">
                    {invoice.plan}
                  </p>
                </td>
                <td className="p-4 whitespace-nowrap">
                  <span className={`text-theme-xs rounded-full px-2 py-0.5 font-medium ${getStatusBadgeClass(invoice.status)}`}>
                    {invoice.status}
                  </span>
                </td>
              <td className="p-4 whitespace-nowrap">
  <div className="flex items-center gap-3">
  
    <p className="text-sm font-medium text-gray-700 dark:text-gray-400">
   
    </p>

 
    <div className="flex items-center gap-2">
      <button className="flex items-center justify-center rounded-lg border border-gray-300 p-2 hover:bg-gray-100">
        <Download className="h-5 w-5 text-gray-600" />
      </button>
      <button className="flex items-center justify-center rounded-lg border border-gray-300 p-2 hover:bg-gray-100">
        <Eye className="h-5 w-5 text-gray-600" />
      </button>
    </div>
  </div>
</td>

                
                <td className="p-4 whitespace-nowrap">
                 
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between border-t border-gray-200 px-5 py-4 sm:flex-row dark:border-gray-800">
        <div className="pb-3 sm:pb-0">
          <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
            Showing
            <span className="text-gray-800 dark:text-white/90">
              {' '}{((currentPage - 1) * itemsPerPage) + (paginatedInvoices.length ? 1 : 0)}{' '}
            </span>
            to
            <span className="text-gray-800 dark:text-white/90">
              {' '}{((currentPage - 1) * itemsPerPage) + paginatedInvoices.length}{' '}
            </span>
            of
            <span className="text-gray-800 dark:text-white/90">
              {' '}{filteredAndSortedInvoices.length}{' '}
            </span>
          </span>
        </div>
        <div className="flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:bg-transparent sm:p-0 dark:bg-white/[0.03] dark:sm:bg-transparent">
    
          <button 
            className={`shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 ${
              currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={previousPage}
            disabled={currentPage === 1}
          >
            <span>
              <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M2.58203 9.99868C2.58174 10.1909 2.6549 10.3833 2.80152 10.53L7.79818 15.5301C8.09097 15.8231 8.56584 15.8233 8.85883 15.5305C9.15183 15.2377 9.152 14.7629 8.85921 14.4699L5.13911 10.7472L16.6665 10.7472C17.0807 10.7472 17.4165 10.4114 17.4165 9.99715C17.4165 9.58294 17.0807 9.24715 16.6665 9.24715L5.14456 9.24715L8.85919 5.53016C9.15199 5.23717 9.15184 4.7623 8.85885 4.4695C8.56587 4.1767 8.09099 4.17685 7.79819 4.46984L2.84069 9.43049C2.68224 9.568 2.58203 9.77087 2.58203 9.99715C2.58203 9.99766 2.58203 9.99817 2.58203 9.99868Z" fill=""></path>
              </svg>
            </span>
          </button>

 
          <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
            Page {currentPage} of {totalPages}
          </span>

 
          <ul className="hidden items-center gap-0.5 sm:flex">
            {visiblePages().map((page) => (
              <li key={page}>
                <button
                  onClick={() => goToPage(page)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium ${
                    page === currentPage 
                      ? 'bg-brand-500 text-white' 
                      : 'hover:bg-brand-500 text-gray-700 hover:text-white dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  {page}
                </button>
              </li>
            ))}
            {visiblePages()[visiblePages().length - 1] < totalPages && (
              <>
                <li>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium text-gray-700 dark:text-gray-400">...</span>
                </li>
                <li>
                  <button
                    onClick={() => goToPage(totalPages)}
                    className="hover:bg-brand-500 flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium text-gray-700 hover:text-white dark:text-gray-400 dark:hover:text-white"
                  >
                    {totalPages}
                  </button>
                </li>
              </>
            )}
          </ul>

 
          <button 
            className={`shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 ${
              currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            onClick={nextPage}
            disabled={currentPage === totalPages}
          >
            <span>
              <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M17.4165 9.9986C17.4168 10.1909 17.3437 10.3832 17.197 10.53L12.2004 15.5301C11.9076 15.8231 11.4327 15.8233 11.1397 15.5305C10.8467 15.2377 10.8465 14.7629 11.1393 14.4699L14.8594 10.7472L3.33203 10.7472C2.91782 10.7472 2.58203 10.4114 2.58203 9.99715C2.58203 9.58294 2.91782 9.24715 3.33203 9.24715L14.854 9.24715L11.1393 5.53016C10.8465 5.23717 10.8467 4.7623 11.1397 4.4695C11.4327 4.1767 11.9075 4.17685 12.2003 4.46984L17.1578 9.43049C17.3163 9.568 17.4165 9.77087 17.4165 9.99715C17.4165 9.99763 17.4165 9.99812 17.4165 9.9986Z" fill=""></path>
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

const Page = () => {
  return (
    <div>

      <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          Billing
        </h2>
        <nav>
          <ol className="flex items-center gap-1.5">
            <li>
              <a
                className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400"
                href="index.html"
              >
                Home
                <svg
                  className="stroke-current"
                  width="17"
                  height="16"
                  viewBox="0 0 17 16"
                  fill="none"
                >
                  <path
                    d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366"
                    stroke=""
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </li>
            <li className="text-sm text-gray-800 dark:text-white/90"> billing</li>
          </ol>
        </nav>
      </div>

 
      <div className="flex flex-col xl:flex-row gap-6">
     
        <div className="rounded-2xl border border-gray-200 bg-white xl:w-4/6 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Plan Details
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-gray-200 p-4 sm:p-6 lg:grid-cols-1 xl:grid-cols-2 dark:border-gray-800">
            <div>
              <ul className="divide-y divide-gray-100 rounded-t-xl border border-gray-200 p-5 dark:divide-gray-800 dark:border-gray-800">
                <li className="py-3 first:pt-0">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-normal text-gray-500 dark:text-gray-400">
                      Current Plan:
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-400">
                      Professional
                    </span>
                  </div>
                </li>
                <li className="py-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-normal text-gray-500 dark:text-gray-400">
                      Monthly Limits:
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-400">
                      25,000 Orders
                    </span>
                  </div>
                </li>
                <li className="py-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-normal text-gray-500 dark:text-gray-400">
                      Cost:
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-400">
                      $199.00{" "}
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        /month
                      </span>
                    </span>
                  </div>
                </li>
                <li className="py-3">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-normal text-gray-500 dark:text-gray-400">
                      Renewal Date:
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-400">
                      Mar 22, 2028
                    </span>
                  </div>
                </li>
              </ul>

              <div className="rounded-b-xl border border-t-0 border-gray-200 p-5 dark:border-gray-800">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                    Orders
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-400">
                    15,299 of 25,500 orders used
                  </span>
                </div>
                <div className="relative h-2 w-full rounded-sm bg-gray-200 dark:bg-gray-800">
                  <div className="bg-brand-500 absolute left-0 h-full w-[55%] rounded-sm"></div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-base font-medium text-gray-800 dark:text-white/90">
                Plan Benefits
              </h3>
              <ul className="space-y-3.5">
                {[
                  "25,500 orders per month",
                  "Unlimited integrations",
                  "Exclusive AutoFile discount",
                  "10 GB Storage",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2.5">
                    <svg
                      className="text-gray-700 dark:text-gray-500"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M12.5 4.86133L6.2221 11.1392L3.5 8.41713"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      {benefit}
                    </span>
                  </li>
                ))}

                <li className="flex items-center gap-2.5">
                  <svg
                    className="text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4.5 11.4992L11.4986 4.50058M4.5 4.50049L11.4986 11.4991"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-sm font-medium text-gray-400 line-through">
                    Custom Templates
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg
                    className="text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4.5 11.4992L11.4986 4.50058M4.5 4.50049L11.4986 11.4991"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-sm font-medium text-gray-400 line-through">
                    Advanced Marketing tool
                  </span>
                </li>
              </ul>

              <div className="mt-24 flex w-full flex-col items-center justify-between gap-3 sm:flex-row">
                <button
                  type="button"
                  className="shadow-theme-xs flex w-full justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]"
                >
                  Cancel Subscription
                </button>
                <button
                  type="button"
                  className="bg-brand-500 hover:bg-brand-600 flex w-full justify-center rounded-lg px-4 py-3 text-sm font-medium text-white"
                >
                  Upgrade to Pro
                </button>
              </div>
            </div>
          </div>
        </div>

      
        <div className="rounded-2xl border border-gray-200 bg-white xl:w-[350px] dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-3 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Billing Info
            </h3>
          </div>
          <div className="border-t border-gray-200 p-4 sm:p-6 dark:border-gray-800">
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  Name
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  Mushafrof Chowdhury
                </span>
              </li>
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  Street
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  800 E Elcamino Real, suite #400
                </span>
              </li>
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  City/State
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  Mountain View,CA,94040
                </span>
              </li>
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  Country
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  United States of America
                </span>
              </li>
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  Zip/Postal code
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  19029
                </span>
              </li>
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  Town/City
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  New York
                </span>
              </li>
              <li className="flex items-center gap-5 py-2.5">
                <span className="w-1/3 text-sm text-gray-500 dark:text-gray-400">
                  VAT Number
                </span>
                <span className="w-2/3 text-sm font-medium text-gray-700 dark:text-gray-400">
                  DE4920348
                </span>
              </li>
            </ul>
            <button
              type="button"
              className="shadow-theme-xs mt-4 flex w-full justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]"
            >
              Update Billing Address
            </button>
          </div>
        </div>
      </div>
      
     
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col justify-between gap-5 px-6 py-5 sm:flex-row sm:items-start">
          <div>
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Payment Methods
            </h3>
          </div>
          <div>
            <button type="button" className="shadow-theme-xs flex w-full justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path d="M5.5 10.0002H15.5006M10.5002 5V15.0006" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              Add New Card
            </button>
          </div>
        </div>
        <div className="border-t border-gray-200 p-4 sm:p-6 dark:border-gray-800">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            
            <div className="flex gap-5 rounded-xl border border-gray-200 p-3 pr-5 dark:border-gray-800">
              <div className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" viewBox="0 0 33 32" fill="none">
                  <circle cx="10.5" cy="16" r="9" fill="#E80B26"></circle>
                  <circle cx="22.5" cy="16" r="9" fill="#F59D31"></circle>
                  <path d="M16.5 22.7085C18.3413 21.0605 19.5 18.6658 19.5 16.0002C19.5 13.3347 18.3413 10.9399 16.5 9.29199C14.6587 10.9399 13.5 13.3347 13.5 16.0002C13.5 18.6658 14.6587 21.0605 16.5 22.7085Z" fill="#FC6020"></path>
                </svg>
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-gray-800 dark:text-white/90">
                  Mastercard
                  <span className="bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500 inline-flex items-center justify-center gap-1 rounded-full py-0.5 pr-2.5 pl-2 text-sm font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="12" viewBox="0 0 13 12" fill="none">
                      <path d="M9.875 3.646L5.16657 8.35442L3.125 6.31285" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    </svg>
                    Default
                  </span>
                </h3>
                <div className="flex flex-wrap items-center justify-between gap-5">
                  <p className="text-sm font-normal text-gray-400 dark:text-gray-400">
                    **** **** **** 9029
                  </p>
                  <p className="text-sm font-normal text-gray-400 dark:text-gray-400">
                    Expiry 01/24
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Edit
                  </button>
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Delete
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-5 rounded-xl border border-gray-200 p-3 pr-5 dark:border-gray-800">
              <div className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800">
                <svg xmlns="http://www.w3.org/2000/svg" width="33" height="18" viewBox="0 0 33 18" fill="none">
                  <g clipPath="url(#clip0_5607_13291)">
                    <path d="M21.2243 3.90918C18.9651 3.90918 16.9462 5.06569 16.9462 7.20245C16.9462 9.65285 20.5268 9.82209 20.5268 11.0531C20.5268 11.5715 19.9254 12.0355 18.8981 12.0355C17.4403 12.0355 16.3507 11.3871 16.3507 11.3871L15.8844 13.5434C15.8844 13.5434 17.1396 14.091 18.8061 14.091C21.2762 14.091 23.2198 12.8777 23.2198 10.7045C23.2198 8.11511 19.6243 7.95089 19.6243 6.80831C19.6243 6.4022 20.118 5.95732 21.1423 5.95732C22.298 5.95732 23.2409 6.42885 23.2409 6.42885L23.6972 4.34631C23.6972 4.34631 22.6712 3.90918 21.2243 3.90918ZM0.554718 4.06638L0.5 4.38071C0.5 4.38071 1.45047 4.55249 2.3065 4.89522C3.40871 5.28816 3.48725 5.51692 3.67287 6.22747L5.69567 13.9289H8.40731L12.5848 4.06638H9.87935L7.19509 10.7719L6.09978 5.08798C5.99931 4.43747 5.49047 4.06638 4.86767 4.06638H0.554718ZM13.6726 4.06638L11.5503 13.9289H14.1301L16.245 4.06634L13.6726 4.06638ZM28.0612 4.06638C27.4391 4.06638 27.1095 4.39529 26.8676 4.97009L23.088 13.9289H25.7934L26.3168 12.4357H29.6128L29.9311 13.9289H32.3182L30.2357 4.06638H28.0612ZM28.413 6.73093L29.2149 10.4318H27.0665L28.413 6.73093Z" fill="#1434CB"></path>
                  </g>
                  <defs>
                    <clipPath id="clip0_5607_13291">
                      <rect width="32" height="17.4545" fill="white" transform="translate(0.5 0.272949)"></rect>
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div>
                <h3 className="mb-2 text-gray-800 dark:text-white/90">
                  Visa
                </h3>
                <div className="flex flex-wrap items-center justify-between gap-5">
                  <p className="text-sm font-normal text-gray-400 dark:text-gray-400">
                    **** **** **** 4328
                  </p>
                  <p className="text-sm font-normal text-gray-400 dark:text-gray-400">
                    Expiry 01/25
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Make Default
                  </button>
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Edit
                  </button>
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Delete
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-5 rounded-xl border border-gray-200 p-3 pr-5 dark:border-gray-800">
              <div className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800">
                <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="0.5" width="32" height="32" rx="16" fill="#1B4BF1"></rect>
                  <path opacity="0.5" d="M23.2413 12.5812C23.457 11.1743 23.2413 10.2365 22.4861 9.37074C21.6589 8.39679 20.1486 8 18.2066 8H12.6326C12.237 8 11.9133 8.28858 11.8414 8.68537L9.50392 23.4749C9.46796 23.7635 9.68373 24.016 9.97142 24.016H13.4237L13.172 25.5311C13.136 25.7836 13.3159 26 13.6035 26H16.5164C16.8761 26 17.1637 25.7475 17.1997 25.4228L17.8111 21.5992C17.847 21.2745 18.1707 21.022 18.4943 21.022H18.9259C21.7309 21.022 23.9605 19.8677 24.6078 16.5491C24.8595 15.1784 24.7516 13.988 24.0324 13.1944C23.8166 12.9419 23.5649 12.7615 23.2413 12.5812Z" fill="white"></path>
                  <path d="M23.2413 12.5812C23.457 11.1743 23.2413 10.2365 22.4861 9.37074C21.6589 8.39679 20.1486 8 18.2066 8H12.6326C12.237 8 11.9133 8.28858 11.8414 8.68537L9.50392 23.4749C9.46796 23.7635 9.68373 24.016 9.97142 24.016H13.4237L14.2509 18.6774C14.3228 18.2806 14.6464 17.992 15.042 17.992H16.6962C19.9328 17.992 22.4501 16.6934 23.1693 12.8697C23.2053 12.7976 23.2053 12.6894 23.2413 12.5812Z" fill="white"></path>
                  <path fillRule="evenodd" clipRule="evenodd" d="M24.1967 12.8768C24.1953 12.884 24.1929 12.8968 24.1892 12.9173C24.1846 12.9428 24.1746 12.998 24.1595 13.0571C24.1535 13.0803 24.1458 13.1083 24.1356 13.14C23.7299 15.2071 22.8141 16.7099 21.4579 17.6785C20.1051 18.6446 18.4356 18.992 16.6962 18.992H15.214L14.2807 25.016H9.97134C9.05713 25.016 8.40434 24.2113 8.51152 23.3513L8.51354 23.335L10.8554 8.51812L10.8574 8.50702C11.0085 7.67314 11.7152 7 12.6325 7H18.2066C20.2089 7 22.1155 7.39441 23.2438 8.71829C23.7128 9.25723 24.0388 9.85067 24.2014 10.5451C24.3613 11.2282 24.3494 11.9515 24.2296 12.7328L24.2168 12.8163L24.1967 12.8768ZM22.486 9.37074C21.6589 8.39679 20.1485 8 18.2066 8H12.6325C12.2369 8 11.9133 8.28858 11.8413 8.68537L9.50384 23.4749C9.46788 23.7635 9.68365 24.016 9.97134 24.016H13.4237L14.2508 18.6774C14.3227 18.2806 14.6464 17.992 15.0419 17.992H16.6962C19.9327 17.992 22.45 16.6934 23.1693 12.8697C23.1887 12.8307 23.1977 12.7811 23.2075 12.7266C23.2158 12.6804 23.2247 12.6308 23.2412 12.5812C23.4569 11.1743 23.2412 10.2365 22.486 9.37074Z" fill="#1B4BF1"></path>
                  <path d="M15.2218 12.6172C15.2578 12.3647 15.5814 12.0401 15.9051 12.0401H20.2924C20.7959 12.0401 21.2993 12.0762 21.7309 12.1483C22.1265 12.2204 22.8457 12.4008 23.2053 12.6172C23.4211 11.2104 23.2053 10.2725 22.4501 9.40681C21.6589 8.39679 20.1486 8 18.2066 8H12.6326C12.237 8 11.9134 8.28858 11.8414 8.68537L9.50392 23.4749C9.46796 23.7635 9.68373 24.016 9.97142 24.016H13.4237L15.2218 12.6172Z" fill="white"></path>
                </svg>
              </div>
              <div>
                <h3 className="mb-2 text-gray-800 dark:text-white/90">
                  Paypal
                </h3>
                <div>
                  <p className="text-sm font-normal text-gray-400 dark:text-gray-400">
                    name@example.com
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Make Default
                  </button>
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Edit
                  </button>
                  <button className="shadow-theme-xs inline-flex h-6 items-center justify-center rounded-md border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    
      <InvoicesTable />
    </div>
  );
};

export default Page;