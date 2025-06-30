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
import React, { useState } from "react";

const categories = [
  { id: "javascript", label: "Javascript" },
  { id: "react", label: "React" },
  { id: "nodejs", label: "Nodejs" },
  { id: "mongodb", label: "Mongodb" },
  { id: "typescript", label: "Typescript" },
  { id: "nextjs", label: "Nextjs" },
  { id: "express", label: "Express" },
  { id: "graphql", label: "Graphql" },
  { id: "firebase", label: "Firebase" },
  { id: "redux", label: "Redux" },
];

const Filter = ({handleFilterChange}) => {
    const [selectedCategories, setSelectedCategories] = useState([])
    const [sortByPrice, setSortByPrice] = useState("")
    
    const handleCategoryChange = ({categoryId}) => {
        setSelectedCategories((prevCategoires) => {
            const newCategories = prevCategoires.includes(categoryId) ? prevCategoires.filter((id) => id !== categoryId) : [...prevCategoires, categoryId]

            handleFilterChange(newCategories, sortByPrice)
            return newCategories
        })
    }

    const selectByPriceHandler = (selectedValue) => {
        setSortByPrice(selectedValue)
        handleFilterChange(selectedCategories, selectedValue)
    }
  return (
    <div>
      <div>
        <h2 className="text-2xl font-medium">Filter Options</h2>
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
        <h2>Categories</h2>
        {
            categories.map((category, index) => (
                <div className="flex items-center" key={index}>
                    <Checkbox id={category.id} key={index} onCheckedChange={() => handleCategoryChange(category.id)} />
                        <Label>
                            {category.label}
                        </Label>
                </div>
            ))
        }
      </div>
    </div>
  );
};

export default Filter;
