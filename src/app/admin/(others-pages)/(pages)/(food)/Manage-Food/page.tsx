"use client";
import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';

interface FoodItem {
  id: number;
  foodName: string;
  foodType: string;
  price: number;
  description: string;
  specialOptions: string;
  categoryName: string;
  weight: string;
  portion: string;
  status: 'Active' | 'Inactive' | 'Draft';
  createdAt: string;
}

export default function ManageFoodPage() {
  const [foods] = useState<FoodItem[]>([
    {
      id: 1,
      foodName: "Grilled Salmon",
      foodType: "Dinner",
      price: 2500,
      description: "Fresh salmon grilled to perfection with herbs",
      specialOptions: "Gluten Free",
      categoryName: "Seafood",
      weight: "300g",
      portion: "Single",
      status: 'Active',
      createdAt: '2024-01-15'
    },
    {
      id: 2,
      foodName: "Chicken Biryani",
      foodType: "Lunch",
      price: 1200,
      description: "Aromatic basmati rice with tender chicken pieces",
      specialOptions: "Spicy",
      categoryName: "Rice",
      weight: "500g",
      portion: "Double",
      status: 'Active',
      createdAt: '2024-01-10'
    },
    {
      id: 3,
      foodName: "Chocolate Lava Cake",
      foodType: "Dinner",
      price: 800,
      description: "Warm chocolate cake with molten center",
      specialOptions: "Vegetarian",
      categoryName: "Dessert",
      weight: "150g",
      portion: "Single",
      status: 'Active',
      createdAt: '2024-01-12'
    },
    {
      id: 4,
      foodName: "Egg Benedict",
      foodType: "Breakfast",
      price: 950,
      description: "Poached eggs on English muffins with hollandaise",
      specialOptions: "",
      categoryName: "Eggs",
      weight: "250g",
      portion: "Single",
      status: 'Inactive',
      createdAt: '2024-01-08'
    },
    {
      id: 5,
      foodName: "Vegetable Platter",
      foodType: "Buffet",
      price: 1800,
      description: "Assorted fresh vegetables with dips",
      specialOptions: "Vegan, Gluten Free",
      categoryName: "Vegetables",
      weight: "400g",
      portion: "Family Pack",
      status: 'Active',
      createdAt: '2024-01-05'
    },
    {
      id: 6,
      foodName: "Beef Steak",
      foodType: "Dinner",
      price: 3200,
      description: "Premium beef steak with mashed potatoes",
      specialOptions: "",
      categoryName: "Meat",
      weight: "350g",
      portion: "Single",
      status: 'Draft',
      createdAt: '2024-01-18'
    },
    {
      id: 7,
      foodName: "Fruit Salad",
      foodType: "Breakfast",
      price: 600,
      description: "Seasonal fruits with honey dressing",
      specialOptions: "Vegan, Gluten Free",
      categoryName: "Fruits",
      weight: "200g",
      portion: "Single",
      status: 'Active',
      createdAt: '2024-01-14'
    },
    {
      id: 8,
      foodName: "Pasta Carbonara",
      foodType: "Lunch",
      price: 1100,
      description: "Creamy pasta with bacon and parmesan",
      specialOptions: "",
      categoryName: "Pasta",
      weight: "350g",
      portion: "Single",
      status: 'Active',
      createdAt: '2024-01-11'
    },
    {
      id: 9,
      foodName: "Mushroom Soup",
      foodType: "Dinner",
      price: 750,
      description: "Creamy mushroom soup with herbs",
      specialOptions: "Vegetarian",
      categoryName: "Soup",
      weight: "300ml",
      portion: "Single",
      status: 'Inactive',
      createdAt: '2024-01-07'
    },
    {
      id: 10,
      foodName: "Cheese Platter",
      foodType: "Buffet",
      price: 2200,
      description: "Assorted cheeses with crackers and fruits",
      specialOptions: "Vegetarian",
      categoryName: "Dairy",
      weight: "450g",
      portion: "Family Pack",
      status: 'Active',
      createdAt: '2024-01-16'
    }
  ]);

  const [sortConfig, setSortConfig] = useState<{ key: keyof FoodItem; direction: 'asc' | 'desc' }>({
    key: 'foodName',
    direction: 'asc'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const itemsPerPage = 8;
  const router = useRouter();

  const filteredFoods = useMemo(() => {
    return foods.filter(food =>
      food.foodName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.foodType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.categoryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.specialOptions.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [foods, searchTerm]);

  const sortedFoods = useMemo(() => {
    const sortableItems = [...filteredFoods];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          if (aValue.toLowerCase() < bValue.toLowerCase()) {
            return sortConfig.direction === 'asc' ? -1 : 1;
          }
          if (aValue.toLowerCase() > bValue.toLowerCase()) {
            return sortConfig.direction === 'asc' ? 1 : -1;
          }
        } else if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredFoods, sortConfig]);

  const paginatedFoods = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedFoods.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedFoods, currentPage]);

  const totalPages = Math.ceil(sortedFoods.length / itemsPerPage);

  const handleSort = (key: keyof FoodItem) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getStatusBadge = (status: FoodItem['status']) => {
    const statusConfig = {
      Active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      Inactive: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
      Draft: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[status]}`}>
        {status}
      </span>
    );
  };

  const SortIcon: React.FC<{ column: keyof FoodItem }> = ({ column }) => (
    <span className="flex flex-col gap-0.5">
      <svg 
        className={sortConfig.key === column && sortConfig.direction === 'asc' ? 'text-gray-800 dark:text-gray-400' : 'text-gray-300'} 
        width="8" 
        height="5" 
        viewBox="0 0 8 5" 
        fill="currentColor"
      >
        <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" />
      </svg>
      <svg 
        className={sortConfig.key === column && sortConfig.direction === 'desc' ? 'text-gray-800 dark:text-gray-400' : 'text-gray-300'} 
        width="8" 
        height="5" 
        viewBox="0 0 8 5" 
        fill="currentColor"
      >
        <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" />
      </svg>
    </span>
  );

  const startEntry = (currentPage - 1) * itemsPerPage + 1;
  const endEntry = Math.min(currentPage * itemsPerPage, sortedFoods.length);

  return (
    <div className="mx-auto max-w-[--breakpoint-2xl] p-4 pb-20 md:p-6 md:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Manage Food Items</h2>
        <nav>
          <ol className="flex items-center gap-1.5">
            <li>
              <a className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400" href="/">
                Home
                <svg className="stroke-current" width="17" height="16" viewBox="0 0 17 16" fill="none">
                  <path d="M6.0765 12.667L10.2432 8.50033L6.0765 4.33366" stroke="" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </li>
            <li className="text-sm text-gray-800 dark:text-white/90">Manage Food</li>
          </ol>
        </nav>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row lg:items-center dark:border-gray-800">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Food Items List</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Track your food items and manage menu efficiently.</p>
          </div>

          <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
            <div className="relative">
              <span className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M3.04199 9.37363C3.04199 5.87693 5.87735 3.04199 9.37533 3.04199C12.8733 3.04199 15.7087 5.87693 15.7087 9.37363C15.7087 12.8703 12.8733 15.7053 9.37533 15.7053C5.87735 15.7053 3.04199 12.8703 3.04199 9.37363ZM9.37533 1.54199C5.04926 1.54199 1.54199 5.04817 1.54199 9.37363C1.54199 13.6991 5.04926 17.2053 9.37533 17.2053C11.2676 17.2053 13.0032 16.5344 14.3572 15.4176L17.1773 18.238C17.4702 18.5309 17.945 18.5309 18.2379 18.238C18.5308 17.9451 18.5309 17.4703 18.238 17.1773L15.4182 14.3573C16.5367 13.0033 17.2087 11.2669 17.2087 9.37363C17.2087 5.04817 13.7014 1.54199 9.37533 1.54199Z" />
                </svg>
              </span>
              <input 
                type="text" 
                placeholder="Search food items..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden xl:w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
              />
            </div>
        
            <div>
              <button className="hover:text-dark-900 shadow-theme-xs relative flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 whitespace-nowrap text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M16.6661 13.3333V15.4166C16.6661 16.1069 16.1064 16.6666 15.4161 16.6666H4.58203C3.89168 16.6666 3.33203 16.1069 3.33203 15.4166V13.3333M10.0004 3.33325L10.0004 13.3333M6.14456 7.18708L9.9986 3.33549L13.8529 7.18708" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Export 
              </button>
            </div>
            <div>
              <button
                onClick={() => router.push('/Add-Food')}
                className="shadow-theme-xs relative flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-blue-600 px-4 py-3 whitespace-nowrap text-white transition-colors hover:bg-blue-700 dark:border-gray-800 dark:bg-blue-900 dark:text-white dark:hover:bg-blue-800"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Food Item
              </button>
            </div>
          </div>
        </div>

        <div className="custom-scrollbar overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('foodName')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Food Name
                    </p>
                    <SortIcon column="foodName" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('foodType')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Type
                    </p>
                    <SortIcon column="foodType" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('categoryName')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Category
                    </p>
                    <SortIcon column="categoryName" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('price')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Price (LKR)
                    </p>
                    <SortIcon column="price" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('portion')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Portion
                    </p>
                    <SortIcon column="portion" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('status')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Status
                    </p>
                    <SortIcon column="status" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => handleSort('createdAt')}>
                    <p className="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
                      Added Date
                    </p>
                    <SortIcon column="createdAt" />
                  </div>
                </th>
                <th className="p-4 text-left text-xs font-medium whitespace-nowrap text-gray-500 dark:text-gray-400">
                  <div className="relative">
                    <span className="sr-only">Actions</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
              {paginatedFoods.map((food) => (
                <tr key={food.id} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="p-4 whitespace-nowrap">
                    <div>
                      <span className="text-theme-sm font-semibold text-gray-800 dark:text-white/90">
                        {food.foodName}
                      </span>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 max-w-xs">
                        {food.description}
                      </p>
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                      {food.foodType}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-400">
                      {food.categoryName}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                      LKR {food.price.toLocaleString()}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-gray-700 dark:text-gray-400">
                        {food.portion}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {food.weight}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    {getStatusBadge(food.status)}
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(food.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="p-4 whitespace-nowrap">
                    <div className="relative flex justify-center">
                      <button className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                        <svg className="fill-current" width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path fillRule="evenodd" clipRule="evenodd" d="M5.99902 10.245C6.96552 10.245 7.74902 11.0285 7.74902 11.995V12.005C7.74902 12.9715 6.96552 13.755 5.99902 13.755C5.03253 13.755 4.24902 12.9715 4.24902 12.005V11.995C4.24902 11.0285 5.03253 10.245 5.99902 10.245ZM17.999 10.245C18.9655 10.245 19.749 11.0285 19.749 11.995V12.005C19.749 12.9715 18.9655 13.755 17.999 13.755C17.0325 13.755 16.249 12.9715 16.249 12.005V11.995C16.249 11.0285 17.0325 10.245 17.999 10.245ZM13.749 11.995C13.749 11.0285 12.9655 10.245 11.999 10.245C11.0325 10.245 10.249 11.0285 10.249 11.995V12.005C10.249 12.9715 11.0325 13.755 11.999 13.755C12.9655 13.755 13.749 12.9715 13.749 12.005V11.995Z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-800">
          <div className="flex justify-center pb-4 sm:hidden">
            <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
              Showing <span className="text-gray-800 dark:text-white/90">{startEntry}</span> to <span className="text-gray-800 dark:text-white/90">{endEntry}</span> of <span className="text-gray-800 dark:text-white/90">{sortedFoods.length}</span>
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="hidden sm:block">
              <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                Showing <span className="text-gray-800 dark:text-white/90">{startEntry}</span> to <span className="text-gray-800 dark:text-white/90">{endEntry}</span> of <span className="text-gray-800 dark:text-white/90">{sortedFoods.length}</span>
              </span>
            </div>
            <div className="flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:rounded-none sm:bg-transparent sm:p-0 dark:bg-gray-900 dark:sm:bg-transparent">
              <button 
                className="shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M2.58203 9.99868C2.58174 10.1909 2.6549 10.3833 2.80152 10.53L7.79818 15.5301C8.09097 15.8231 8.56584 15.8233 8.85883 15.5305C9.15183 15.2377 9.152 14.7629 8.85921 14.4699L5.13911 10.7472L16.6665 10.7472C17.0807 10.7472 17.4165 10.4114 17.4165 9.99715C17.4165 9.58294 17.0807 9.24715 16.6665 9.24715L5.14456 9.24715L8.85919 5.53016C9.15199 5.23717 9.15184 4.7623 8.85885 4.4695C8.56587 4.1767 8.09099 4.17685 7.79819 4.46984L2.84069 9.43049C2.68224 9.568 2.58203 9.77087 2.58203 9.99715C2.58203 9.99766 2.58203 9.99817 2.58203 9.99868Z" />
                </svg>
              </button>

              <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
                Page <span>{currentPage}</span> of <span>{totalPages}</span>
              </span>

              <ul className="hidden items-center gap-0.5 sm:flex">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <li key={pageNum}>
                    <button
                      onClick={() => handlePageChange(pageNum)}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-blue-500 hover:text-white dark:text-gray-400 dark:hover:text-white'
                      }`}
                    >
                      {pageNum}
                    </button>
                  </li>
                ))}
              </ul>

              <button 
                className="shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path fillRule="evenodd" clipRule="evenodd" d="M17.4165 9.9986C17.4168 10.1909 17.3437 10.3832 17.197 10.53L12.2004 15.5301C11.9076 15.8231 11.4327 15.8233 11.1397 15.5305C10.8467 15.2377 10.8465 14.7629 11.1393 14.4699L14.8594 10.7472L3.33203 10.7472C2.91782 10.7472 2.58203 10.4114 2.58203 9.99715C2.58203 9.58294 2.91782 9.24715 3.33203 9.24715L14.854 9.24715L11.1393 5.53016C10.8465 5.23717 10.8467 4.7623 11.1397 4.4695C11.4327 4.1767 11.9075 4.17685 12.2003 4.46984L17.1578 9.43049C17.3163 9.568 17.4165 9.77087 17.4165 9.99715C17.4165 9.99763 17.4165 9.99812 17.4165 9.9986Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}