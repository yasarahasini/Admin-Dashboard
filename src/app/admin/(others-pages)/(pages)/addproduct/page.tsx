"use client";
import React, { useState } from "react";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";

export default function AddHotelPage() {
  const [selectedHotel, setSelectedHotel] = useState("");
  const [showMenuForm, setShowMenuForm] = useState(false);
    const [menuType, setMenuType] = useState("");

  const handleHotelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const hotel = e.target.value;
    setSelectedHotel(hotel);
    setShowMenuForm(!!hotel); 
  };

  const handleSave = () => {
    console.log("Hotel Added Successfully...");
    console.log("Selected Hotel:", selectedHotel);
  };

  return (
    <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
 
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          Add Hotel
        </h2>
      </div>

      <div className="space-y-6">
   
       <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800">
  <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-4">
    Select Hotel
  </h2>
  <div className="flex items-center gap-4">
   
    {selectedHotel && (
      <img
        src={
          selectedHotel === "Hotel Paradise"
            ? "/images/hotel/paradise.jpg"
            : selectedHotel === "Ocean View"
            ? "/images/hotel/ocean.jpg"
            : selectedHotel === "Mountain Resort"
            ? "/images/hotel/resort.jpg"
            : "/images/default-hotel.jpg"
        }
        alt={selectedHotel}
        className="w-24 h-24 object-cover rounded-lg border border-gray-300"
      />
    )}

 
    <div className="flex-1">
      <Label>Choose Hotel</Label>
      <select
        value={selectedHotel}
        onChange={handleHotelChange}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
      >
        <option value="">Select a hotel</option>
        <option value="Hotel Paradise">Hotel Paradise</option>
        <option value="Ocean View">Ocean View</option>
        <option value="Mountain Resort">Mountain Resort</option>
      </select>
    </div>
  </div>
</div>


        {showMenuForm && (
        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-4">
        Hotel Menu for {selectedHotel}
      </h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 2xl:gap-x-12">
        <div>
          <Label>Menu Type</Label>
          <select
            value={menuType}
            onChange={(e) => setMenuType(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
          >
            <option value="">Select menu type</option>
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
            <option value="buffet">Buffet</option>
          </select>
        </div>

      
        <div>
          <Label>Special Dishes</Label>
          <Input
            type="text"
            placeholder="Enter top dishes (comma separated)"
          />
        </div>

        <div>
          <Label>Average Meal Price (LKR)</Label>
          <Input type="number" placeholder="Enter average price" />
        </div>

        <div className="lg:col-span-2 2xl:col-span-3">
          <Label>Menu Description</Label>
          <textarea
            rows={3}
            placeholder="Describe the hotel’s dining options..."
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
          />
        </div>

   
        {menuType === "breakfast" && (
          <div className="lg:col-span-2 2xl:col-span-3">
            <Label>Breakfast Special Options</Label>
            <Input type="text" placeholder="Eggs, Pancakes, Toast..." />
          </div>
        )}

        {menuType === "lunch" && (
          <div className="lg:col-span-2 2xl:col-span-3">
            <Label>Lunch Specials</Label>
            <Input type="text" placeholder="Burgers, Salads..." />
          </div>
        )}

        {menuType === "dinner" && (
          <div className="lg:col-span-2 2xl:col-span-3">
            <Label>Dinner Specials</Label>
            <Input type="text" placeholder="Steak, Pasta..." />
          </div>
        )}

        {menuType === "buffet" && (
          <div className="lg:col-span-2 2xl:col-span-3">
            <Label>Buffet Options</Label>
            <Input type="text" placeholder="All-you-can-eat options..." />
          </div>
        )}
      </div>
    </div>
        )}


        <div className="flex justify-end gap-4 mt-6">
          <Button size="sm" variant="outline">
            Save as Draft
          </Button>
          <Button size="sm" onClick={handleSave}>
            Publish Hotel
          </Button>
        </div>
      </div>
    </div>
  );
}
