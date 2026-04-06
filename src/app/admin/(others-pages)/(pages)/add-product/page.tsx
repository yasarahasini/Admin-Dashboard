"use client";
import React from "react";

import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";

export default function UserInfoCard() {
  const handleSave = () => {
    console.log("Saving changes...");
  };
  return (
    <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
  <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90"> Add Products</h2>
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
            <li className="text-sm text-gray-800 dark:text-white/90">Products </li>
          </ol>
        </nav>
      </div>
      <div className=" mx-auto space-y-5">

        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800 ">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90"> Product Description</h2>
           
   

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 2xl:gap-x-12">
            <div>
              <Label>Product Name</Label>
              <Input type="text" defaultValue="" />
            </div>

            <div>
              <Label>Category</Label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                <option value="" disabled>Select category</option>
                <option value="laptop">Laptop</option>
                <option value="phone">Phone</option>
                <option value="watch">Watch</option>
                <option value="electronics">Electronics</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            <div>
              <Label>Brand</Label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                <option value="" disabled>Select brand</option>
                <option value="apple">Apple</option>
                <option value="samsung">Samsung</option>
                <option value="lg">LG</option>
              </select>
            </div>

            <div>
              <Label>Color</Label>
              <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                <option value="" disabled>Select color</option>
                <option value="black">Black</option>
                <option value="white">White</option>
                <option value="silver">Silver</option>
                <option value="blue">Blue</option>
                <option value="gold">Gold</option>
              </select>
            </div>

            <div>
              <Label>Weight (kg)</Label>
              <Input type="number" placeholder="Enter weight" />
            </div>

            <div>
              <Label>Length (cm)</Label>
              <Input type="number" placeholder="Enter length" />
            </div>

            <div>
              <Label>Width (cm)</Label>
              <Input type="number" placeholder="Enter width" />
            </div>

            <div className="lg:col-span-2 2xl:col-span-3">
              <Label>Description</Label>
              <textarea
                rows={4}
                placeholder="Enter detailed product description..."
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>
          </div>
        </div>

       
        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
            Pricing & Availability
          </h2>

          <form className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 2xl:gap-x-12">
            
                          <div>
                <Label>Weight (kg)</Label>
                <Input type="number" defaultValue={50} />
              </div>
                       <div>
                <Label>Length (kg)</Label>
                <Input type="number" defaultValue={50} />
              </div>
                       <div>
                <Label>Weight (cm)</Label>
                <Input type="number" defaultValue={50} />
              </div>
              <div>
                <Label>Stock Quantity</Label>
                <Input type="number" defaultValue={50} />
              </div>

              <div>
                <Label>Availability Status</Label>
                <select className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200">
                  <option value="" disabled>Select Availability</option>
                  <option value="in-stock">In Stock</option>
                  <option value="out-of-stock">Out Of Stock</option>
                </select>
              </div>

            <div className="lg:col-span-2 2xl:col-span-3">
 <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">  Product Images</h2>
  <div className="mt-2">
    <label
      htmlFor="product-images"
      className="flex h-65 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-blue-500 bg-white text-center text-sm text-gray-500 hover:bg-gray-50 dark:border-blue-400 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 mb-2 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v6m0 0l-3-3m3 3l3-3M12 4v4"
        />
      </svg>
      <span>Click to upload or drag and drop</span>
      <span className="text-xs text-gray-400">
        SVG, PNG, JPG or GIF (MAX. 1000x900px)
      </span>
      <input
        id="product-images"
        type="file"
        accept="image/*"
        multiple
        className="hidden"
      />
    </label>
  </div>
</div>

            </div>

            <div className="flex justify-end gap-4 mt-6">
              <Button size="sm" variant="outline">Draft</Button>
              <Button size="sm" onClick={handleSave}>Publish Product</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
