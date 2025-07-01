import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select"; // Adjust based on your imports

import { Separator } from "@/components/ui/separator";
import React, { useState, useEffect } from "react";

const categories = [
  { id: "Web Development", label: "Web Development" },
  { id: "Data Science", label: "Data Science" },
  { id: "Programming", label: "Programming" },
  { id: "AI", label: "AI" },
  { id: "Mobile Development", label: "Mobile Development" },
  { id: "Cloud Computing", label: "Cloud Computing" },
  { id: "DevOps", label: "DevOps" },
  { id: "Cybersecurity", label: "Cybersecurity" },
  { id: "Blockchain", label: "Blockchain" },
  { id: "Game Development", label: "Game Development" },
  { id: "Database", label: "Database" },
  { id: "Machine Learning", label: "Machine Learning" },
  { id: "UI/UX Design", label: "UI/UX Design" },
  { id: "Internet of Things", label: "Internet of Things" },
  { id: "AR/VR", label: "AR/VR" },
];

const Filter = ({ handleFilterChange }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

  // Call handleFilterChange only when selectedCategories or sortByPrice changes
  useEffect(() => {
    handleFilterChange(selectedCategories, sortByPrice);
  }, [selectedCategories, sortByPrice]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategories((prevCategories) => {
      return prevCategories.includes(categoryId)
        ? prevCategories.filter((id) => id !== categoryId)
        : [...prevCategories, categoryId];
    });
  };

  const selectByPriceHandler = (selectedValue) => {
    setSortByPrice(selectedValue);
  };
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-medium">Filter Options</h2>
        <Select onValueChange={selectByPriceHandler}>
          <SelectTrigger>
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Sort by price</SelectLabel>
              <SelectItem value="low">Low to high</SelectItem>
              <SelectItem value="high">High to low</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <Separator />
      <div>
        <h2 className="text-xl font-medium">Categories</h2>
        <div className="flex flex-col gap-2 mt-2">
          {categories.map((category, index) => (
            <div className="flex items-center" key={index}>
              <input
                type="checkbox"
                id={category.id}
                checked={selectedCategories.includes(category.id)}
                onChange={() => handleCategoryChange(category.id)}
                className="w-4 h-4 accent-blue-500 cursor-pointer"
              />
              <label htmlFor={category.id} className="ml-2 text-sm">
                {category.label}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filter;
