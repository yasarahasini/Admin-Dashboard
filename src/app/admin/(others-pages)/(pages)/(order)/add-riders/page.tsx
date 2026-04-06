"use client";
import React, { useState } from "react";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { Edit, Trash2 } from "lucide-react";

interface Rider {
  id: number;
  riderName: string;
  phoneNumber: string;
  email: string;
  deviceAssign: string;
  deviceName: string;
  imeiNumber: string;
  vehicleType: string;
  vehicleNumber: string;
  riderRating: string;
  uploadDocuments: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  status: string;
}

export default function AddRiderPage() {
  const [riders, setRiders] = useState<Rider[]>([
    {
      id: 1,
      riderName: "John Doe",
      phoneNumber: "001-234-5678",
      email: "john.doe@example.com",
      deviceAssign: "DEV001",
      deviceName: "Samsung Tablet",
      imeiNumber: "990293084349",
      vehicleType: "Motorcycle",
      vehicleNumber: "ABC-1234",
      riderRating: "4.8",
      uploadDocuments: "verified",
      emergencyContactName: "Jane Doe",
      emergencyContactPhone: "001-234-5679",
      status: "Active"
    },
    {
      id: 2,
      riderName: "Jane Smith",
      phoneNumber: "001-234-5680",
      email: "jane.smith@example.com",
      deviceAssign: "DEV002",
      deviceName: "iPad Mini",
      imeiNumber: "990293084350",
      vehicleType: "Scooter",
      vehicleNumber: "XYZ-5678",
      riderRating: "4.5",
      uploadDocuments: "pending",
      emergencyContactName: "John Smith",
      emergencyContactPhone: "001-234-5681",
      status: "Active"
    },
  ]);

  const [formData, setFormData] = useState<Rider>({
    id: Date.now(),
    riderName: "",
    phoneNumber: "",
    email: "",
    deviceAssign: "",
    deviceName: "",
    imeiNumber: "",
    vehicleType: "",
    vehicleNumber: "",
    riderRating: "",
    uploadDocuments: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    status: "Active"
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    if (!formData.riderName || !formData.phoneNumber || !formData.email) {
      alert("Please fill required fields!");
      return;
    }

    if (isEditing) {
      setRiders(
        riders.map((rider) =>
          rider.id === formData.id ? { ...formData } : rider
        )
      );
      setIsEditing(false);
    } else {
      setRiders([...riders, { ...formData, id: Date.now() }]);
    }

    setFormData({
      id: Date.now(),
      riderName: "",
      phoneNumber: "",
      email: "",
      deviceAssign: "",
      deviceName: "",
      imeiNumber: "",
      vehicleType: "",
      vehicleNumber: "",
      riderRating: "",
      uploadDocuments: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      status: "Active"
    });
  };

  const handleEdit = (rider: Rider) => {
    setFormData(rider);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this rider?")) {
      setRiders(riders.filter((rider) => rider.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({
      id: Date.now(),
      riderName: "",
      phoneNumber: "",
      email: "",
      deviceAssign: "",
      deviceName: "",
      imeiNumber: "",
      vehicleType: "",
      vehicleNumber: "",
      riderRating: "",
      uploadDocuments: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      status: "Active"
    });
    setIsEditing(false);
  };

  return (
    <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          {isEditing ? "Edit Rider" : "Add Riders"}
        </h2>
      </div>

      <div className="mx-auto space-y-5">
        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800">
          <p className=" text-gray-400 dark:text-white/90 mb-4">
    <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Rider Registraction</h2>
            Register new riders on the system from here. Add details email and device ID of the new rider.
          </p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 mt-4">
          
            <div>
              <Label htmlFor="riderName">Rider Name </Label>
              <Input
                id="riderName"
                name="riderName"
                type="text"
                value={formData.riderName}
                onChange={handleChange}
                placeholder="Enter rider name"
                required
              />
            </div>

            <div>
              <Label htmlFor="phoneNumber">Phone Number </Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                type="text"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="e.g., 001-234-5678"
                required
              />
            </div>

            <div>
              <Label htmlFor="email">Email </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g., rider@gmail.com"
                required
              />
            </div>

         
            <div>
              <Label htmlFor="deviceAssign">Device Assign</Label>
              <Input
                id="deviceAssign"
                name="deviceAssign"
                type="text"
                value={formData.deviceAssign}
                onChange={handleChange}
                placeholder="e.g., DEV001"
              />
            </div>

            <div>
              <Label htmlFor="deviceName">Device Name</Label>
              <Input
                {...({
                  id: "deviceName",
                  name: "deviceName",
                  type: "text",
                  value: formData.deviceName,
                  onChange: handleChange,
                  placeholder: "e.g., Samsung Tablet",
                } as any)}
              />
            </div>

            <div>
              <Label htmlFor="imeiNumber">IMEI Number</Label>
              <Input
                id="imeiNumber"
                name="imeiNumber"
                type="text"
                value={formData.imeiNumber}
                onChange={handleChange}
                placeholder="e.g., 990293084349"
              />
            </div>
 <div className="flex  gap-4 mt-6">
           
            <Button size="sm" onClick={handleSave}>
              {isEditing ? "Update Rider" : "Add Device"}
            </Button>
          </div>
         

         <div> </div>
            <div>
              <Label htmlFor="vehicleType">Vehicle Type</Label>
              <select
                id="vehicleType"
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700"
              >
                <option value="">Select vehicle type</option>
                <option value="Motorcycle">Motorcycle</option>
                <option value="Scooter">Scooter</option>
                <option value="Bicycle">Bicycle</option>
                <option value="Car">Car</option>
              </select>
            </div>

            <div>
              <Label htmlFor="vehicleNumber">Vehicle Number</Label>
              <Input
                id="vehicleNumber"
                name="vehicleNumber"
                type="text"
                value={formData.vehicleNumber}
                onChange={handleChange}
                placeholder="e.g., ABC-1234"
              />
            </div>

            <div>
              <Label htmlFor="riderRating">Rider Rating</Label>
              <Input
                id="riderRating"
                name="riderRating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData.riderRating}
                onChange={handleChange}
                placeholder="e.g., 4.5"
              />
            </div>

      
            <div>
              <Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
              <Input
                id="emergencyContactName"
                name="emergencyContactName"
                type="text"
                value={formData.emergencyContactName}
                onChange={handleChange}
                placeholder="e.g., Emergency contact name"
              />
            </div>

            <div>
              <Label htmlFor="emergencyContactPhone">Emergency Contact Phone</Label>
              <Input
                id="emergencyContactPhone"
                name="emergencyContactPhone"
                type="text"
                value={formData.emergencyContactPhone}
                onChange={handleChange}
                placeholder="e.g., 001-234-5679"
              />
            </div>
 <div>
      <Label htmlFor="uploadDocuments">Upload Document</Label>
      <select
        id="uploadDocuments"
        name="uploadDocuments"
        value={formData.uploadDocuments}
        onChange={handleChange}
        className="w-full border border-gray-300 rounded-lg p-2 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700"
      >
        <option value="">Select document</option>
        <option value="nic">NIC</option>
        <option value="drivingLicense">Driving License</option>
        <option value="profilePhoto">Profile Photo</option>
      </select>
    </div>

            <div>
              <Label htmlFor="status">Rider Status</Label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-2 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>

          <div className="flex  gap-4 mt-6">
            {isEditing && (
              <Button size="sm" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            )}
            <Button size="sm" onClick={handleSave}>
              {isEditing ? "Update Rider" : "Add Rider"}
            </Button>
          </div>
        </div>
      </div>

   
      <div className="mt-10 overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white/90">
          Riders List ({riders.length})
        </h3>
        {riders.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No riders added yet.</p>
        ) : (
          <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">Rider Name</th>
                  <th className="px-4 py-3 text-left">Phone</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Vehicle</th>
                  <th className="px-4 py-3 text-left">Device</th>
                  <th className="px-4 py-3 text-left">Rating</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800">
                {riders.map((rider) => (
                  <tr
                    key={rider.id}
                    className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800 dark:text-white/90">
                      {rider.riderName}
                    </td>
                    <td className="px-4 py-3">{rider.phoneNumber}</td>
                    <td className="px-4 py-3">{rider.email}</td>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium">{rider.vehicleType}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {rider.vehicleNumber}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>
                        <div className="font-medium">{rider.deviceName}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {rider.deviceAssign}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        ⭐ {rider.riderRating}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          rider.status === "Active"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : rider.status === "Suspended"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
                        }`}
                      >
                        {rider.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(rider)}
                          className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(rider.id)}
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