"use client";
import React, { useState } from "react";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { Edit, Trash2 } from "lucide-react";

interface Hotel {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  longitude: string;
  latitude: string;
  description: string;
  hotelType: string;
  category: string;
  checkIn: string;
  checkOut: string;
  price: string;
  avgRoomRate: string;
  availableRooms: string;
  image?: string;
}

export default function AddHotelPage() {
  const initialHotels: Hotel[] = [
    {
      id: 1,
      name: "Sunrise Resort",
      address: "123 Beach Rd, Miami",
      phone: "123-456-7890",
      email: "contact@sunrise.com",
      longitude: "25.7617",
      latitude: "-80.1918",
      description: "A beautiful beachfront resort with luxury amenities.",
      hotelType: "Resort",
      category: "5-star",
      checkIn: "14:00",
      checkOut: "11:00",
      price: "250",
      avgRoomRate: "300",
      availableRooms: "20",
      image: "",
    },
    {
      id: 2,
      name: "Cityview Hotel",
      address: "456 Downtown St, New York",
      phone: "987-654-3210",
      email: "info@cityview.com",
      longitude: "40.7128",
      latitude: "-74.0060",
      description: "Modern city hotel with great skyline views.",
      hotelType: "City Hotel",
      category: "4-star",
      checkIn: "15:00",
      checkOut: "12:00",
      price: "180",
      avgRoomRate: "200",
      availableRooms: "15",
      image: "",
    },
  ];

  const [hotels, setHotels] = useState<Hotel[]>(initialHotels);
  const [formData, setFormData] = useState<Hotel>({
    id: Date.now(),
    name: "",
    address: "",
    phone: "",
    email: "",
    longitude: "",
    latitude: "",
    description: "",
    hotelType: "",
    category: "",
    checkIn: "",
    checkOut: "",
    price: "",
    avgRoomRate: "",
    availableRooms: "",
    image: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.address) {
      alert("Please fill required fields!");
      return;
    }

    if (isEditing) {
      setHotels(
        hotels.map((hotel) =>
          hotel.id === formData.id ? { ...formData } : hotel
        )
      );
      setIsEditing(false);
    } else {
      setHotels([...hotels, { ...formData, id: Date.now() }]);
    }

    setFormData({
      id: Date.now(),
      name: "",
      address: "",
      phone: "",
      email: "",
      longitude: "",
      latitude: "",
      description: "",
      hotelType: "",
      category: "",
      checkIn: "",
      checkOut: "",
      price: "",
      avgRoomRate: "",
      availableRooms: "",
      image: "",
    });
  };

  const handleEdit = (hotel: Hotel) => {
    setFormData(hotel);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this hotel?")) {
      setHotels(hotels.filter((hotel) => hotel.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({
      id: Date.now(),
      name: "",
      address: "",
      phone: "",
      email: "",
      longitude: "",
      latitude: "",
      description: "",
      hotelType: "",
      category: "",
      checkIn: "",
      checkOut: "",
      price: "",
      avgRoomRate: "",
      availableRooms: "",
      image: "",
    });
    setIsEditing(false);
  };

  return (
    <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          {isEditing ? "Edit Hotel" : "Add Hotel"}
        </h2>
      </div>

      <div className="mx-auto space-y-5">
        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
            Hotel Details
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 mt-4">
        
            <div>
              <Label htmlFor="name">Hotel Name </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter hotel name"
                required
              />
            </div>

            <div>
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter hotel address"
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>

         
            <div>
              <Label htmlFor="hotelType">Hotel Type</Label>
              <select
                id="hotelType"
                name="hotelType"
                value={formData.hotelType}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700"
              >
                <option value="">Select type</option>
                <option value="Resort">Resort</option>
                <option value="City Hotel">City Hotel</option>
                <option value="Boutique">Boutique</option>
                <option value="Guest House">Guest House</option>
              </select>
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border rounded-lg p-2 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700"
              >
                <option value="">Select category</option>
                <option value="3-star">3 Star</option>
                <option value="4-star">4 Star</option>
                <option value="5-star">5 Star</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

            <div>
              <Label htmlFor="longitude">Longitude</Label>
              <Input
                id="longitude"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
                placeholder="Enter longitude"
              />
            </div>

            <div>
              <Label htmlFor="latitude">Latitude</Label>
              <Input
                id="latitude"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
                placeholder="Enter latitude"
              />
            </div>

          
            <div>
              <Label htmlFor="checkIn">Check-In Time</Label>
              <Input
                id="checkIn"
                name="checkIn"
                type="time"
                value={formData.checkIn}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label htmlFor="checkOut">Check-Out Time</Label>
              <Input
                id="checkOut"
                name="checkOut"
                type="time"
                value={formData.checkOut}
                onChange={handleChange}
              />
            </div>

            <div>
              <Label htmlFor="avgRoomRate">Average Room Rate ($)</Label>
              <Input
                id="avgRoomRate"
                name="avgRoomRate"
                type="number"
                value={formData.avgRoomRate}
                onChange={handleChange}
                placeholder="Enter average room rate"
                min="0"
              />
            </div>

            <div>
              <Label htmlFor="availableRooms">Available Rooms</Label>
              <Input
                id="availableRooms"
                name="availableRooms"
                type="number"
                value={formData.availableRooms}
                onChange={handleChange}
                placeholder="Enter number of rooms"
                min="0"
              />
            </div>

            <div>
              <Label htmlFor="price">Price (Per Night)</Label>
              <Input
                id="price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price per night"
                min="0"
              />
            </div>

      
            <div>
              <Label htmlFor="image">Hotel Image</Label>
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block w-full text-sm border border-gray-300 rounded-lg cursor-pointer dark:bg-gray-900 dark:border-gray-700 p-2"
              />
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Hotel Preview"
                  className="mt-2 h-24 w-24 object-cover rounded-md"
                />
              )}
            </div>

            <div className="lg:col-span-2 2xl:col-span-3">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter detailed hotel description..."
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-6">
            {isEditing && (
              <Button size="sm" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            )}
            <Button size="sm" variant="outline">
              Save as Draft
            </Button>
            <Button size="sm" onClick={handleSave}>
              {isEditing ? "Update Hotel" : "Publish Hotel"}
            </Button>
          </div>
        </div>
      </div>

   
      <div className="mt-10 overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white/90">
          Hotel List ({hotels.length})
        </h3>
        {hotels.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No hotels added yet.</p>
        ) : (
          <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Rooms</th>
                  <th className="px-4 py-3 text-left">Rate</th>
                  <th className="px-4 py-3 text-left">Check-In</th>
                  <th className="px-4 py-3 text-left">Check-Out</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800">
                {hotels.map((hotel) => (
                  <tr
                    key={hotel.id}
                    className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {hotel.image && (
                          <img
                            src={hotel.image}
                            alt="Hotel"
                            className="h-10 w-10 rounded object-cover"
                          />
                        )}
                        <div>
                          <div className="font-medium text-gray-800 dark:text-white/90">
                            {hotel.name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {hotel.address}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{hotel.hotelType || "-"}</td>
                    <td className="px-4 py-3">{hotel.category || "-"}</td>
                    <td className="px-4 py-3">{hotel.availableRooms || "0"}</td>
                    <td className="px-4 py-3">
                      ${hotel.avgRoomRate || "0"}
                    </td>
                    <td className="px-4 py-3">{hotel.checkIn || "-"}</td>
                    <td className="px-4 py-3">{hotel.checkOut || "-"}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(hotel)}
                          className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(hotel.id)}
                          className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}