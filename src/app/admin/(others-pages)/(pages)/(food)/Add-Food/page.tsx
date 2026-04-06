"use client";
import React, { useState } from "react";
import Button from "@/components/ui/button/Button";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { Edit, Trash2 } from "lucide-react";

interface Food {
  id: number;
  foodName: string;
  foodType: string;
  price: string;
  description: string;
  specialOptions: string;
  categoryName: string;
  weight: string;
  portion: string;
  photo: string;
}

export default function AddFoodPage() {
  const [foods, setFoods] = useState<Food[]>([
    {
      id: 1,
      foodName: "Grilled Chicken Burger",
      foodType: "Non-Vegetarian",
      price: "1200",
      description: "Juicy grilled chicken with lettuce, tomato, and sauce.",
      specialOptions: "Extra cheese available",
      categoryName: "Fast Food",
      weight: "250g",
      portion: "1 burger",
      photo: "/images/foods/burger.jpg",
    },
    {
      id: 2,
      foodName: "Vegetable Fried Rice",
      foodType: "Vegetarian",
      price: "900",
      description: "Stir-fried rice with fresh vegetables and soy sauce.",
      specialOptions: "Add egg or tofu",
      categoryName: "Main Course",
      weight: "500g",
      portion: "1 plate",
      photo: "/images/foods/fried-rice.jpg",
    },
  ]);

  const [formData, setFormData] = useState<Food>({
    id: Date.now(),
    foodName: "",
    foodType: "",
    price: "",
    description: "",
    specialOptions: "",
    categoryName: "",
    weight: "",
    portion: "",
    photo: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    if (!formData.foodName || !formData.price) {
      alert("Please fill required fields!");
      return;
    }

    if (isEditing) {
      setFoods(
        foods.map((food) =>
          food.id === formData.id ? { ...formData } : food
        )
      );
      setIsEditing(false);
    } else {
      setFoods([...foods, { ...formData, id: Date.now() }]);
    }

    setFormData({
      id: Date.now(),
      foodName: "",
      foodType: "",
      price: "",
      description: "",
      specialOptions: "",
      categoryName: "",
      weight: "",
      portion: "",
      photo: "",
    });
  };

  const handleEdit = (food: Food) => {
    setFormData(food);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this food item?")) {
      setFoods(foods.filter((food) => food.id !== id));
    }
  };

  return (
    <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          {isEditing ? "Edit Food" : "Add Food"}
        </h2>
      </div>

 
      <div className="mx-auto space-y-5">
        <div className="p-6 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-800">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
            Food Details
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3 mt-4">
            <div>
              <Label>Food Name</Label>
              <Input
                name="foodName"
                type="text"
                value={formData.foodName}
                onChange={handleChange}
                placeholder="Enter food name"
              />
            </div>

            <div>
              <Label>Food Type</Label>
              <Input
                name="foodType"
                type="text"
                value={formData.foodType}
                onChange={handleChange}
                placeholder="e.g., Vegetarian, Non-Vegetarian"
              />
            </div>

            <div>
              <Label>Category Name</Label>
              <Input
                name="categoryName"
                type="text"
                value={formData.categoryName}
                onChange={handleChange}
                placeholder="e.g., Fast Food, Desserts"
              />
            </div>

            <div>
              <Label>Price (LKR)</Label>
              <Input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
              />
            </div>

            <div>
              <Label>Weight</Label>
              <Input
                name="weight"
                type="text"
                value={formData.weight}
                onChange={handleChange}
                placeholder="e.g., 250g"
              />
            </div>

            <div>
              <Label>Portion</Label>
              <Input
                name="portion"
                type="text"
                value={formData.portion}
                onChange={handleChange}
                placeholder="e.g., 1 plate, 2 pieces"
              />
            </div>

            <div>
              <Label>Photo URL</Label>
              <Input
                name="photo"
                type="text"
                value={formData.photo}
                onChange={handleChange}
                placeholder="Enter image URL"
              />
            </div>

            <div className="lg:col-span-2 2xl:col-span-3">
              <Label>Description</Label>
              <textarea
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter detailed food description..."
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>

            <div className="lg:col-span-2 2xl:col-span-3">
              <Label>Special Options</Label>
              <textarea
                name="specialOptions"
                rows={3}
                value={formData.specialOptions}
                onChange={handleChange}
                placeholder="e.g., Extra cheese, Add egg, Gluten-free option"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-6">
            <Button size="sm" variant="outline">
              Draft
            </Button>
            <Button size="sm" onClick={handleSave}>
              {isEditing ? "Update Food" : "Publish Food"}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white/90">
          Food List
        </h3>
        {foods.length === 0 ? (
          <p className="text-gray-500">No food items added yet.</p>
        ) : (
          <table className="min-w-full border border-gray-200 dark:border-gray-800 text-sm">
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
              <tr>
                <th className="px-4 py-2 text-left">Food Name</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Weight</th>
                <th className="px-4 py-2 text-left">Portion</th>
                <th className="px-4 py-2 text-left">Special Options</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((food) => (
                <tr
                  key={food.id}
                  className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                >
                  <td className="px-4 py-2">{food.foodName}</td>
                  <td className="px-4 py-2">{food.foodType}</td>
                  <td className="px-4 py-2">{food.categoryName}</td>
                  <td className="px-4 py-2">Rs. {food.price}</td>
                  <td className="px-4 py-2">{food.weight}</td>
                  <td className="px-4 py-2">{food.portion}</td>
                  <td className="px-4 py-2">{food.specialOptions}</td>
                  <td className="px-4 py-2">{food.description}</td>
                  <td className="px-4 py-2 text-center flex gap-3 justify-center">
                    <button
                      onClick={() => handleEdit(food)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(food.id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
