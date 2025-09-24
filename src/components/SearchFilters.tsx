import React, { useState } from "react";
import { Search, MapPin, Calendar, Users, Home, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarComponent } from "./ui/calendar";
import { format } from "date-fns";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";

interface SearchFiltersProps {
  onFilterChange?: (filters: FilterState) => void;
  onViewToggle?: (view: "grid" | "map") => void;
}

interface FilterState {
  location: string;
  dateRange: { from: Date | undefined; to: Date | undefined };
  guests: number;
  propertyType: string;
  amenities: string[];
}

const SearchFilters: React.FC<SearchFiltersProps> = ({
  onFilterChange = () => {},
  onViewToggle = () => {},
}) => {
  const [filters, setFilters] = useState<FilterState>({
    location: "",
    dateRange: { from: undefined, to: undefined },
    guests: 1,
    propertyType: "any",
    amenities: [],
  });

  const [view, setView] = useState<"grid" | "map">("grid");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  const [isPropertyTypeOpen, setIsPropertyTypeOpen] = useState(false);
  const [isAmenitiesOpen, setIsAmenitiesOpen] = useState(false);

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, location: e.target.value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleDateRangeChange = (range: {
    from: Date | undefined;
    to: Date | undefined;
  }) => {
    const newFilters = { ...filters, dateRange: range };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleGuestsChange = (value: string) => {
    const newFilters = { ...filters, guests: parseInt(value) };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePropertyTypeChange = (value: string) => {
    const newFilters = { ...filters, propertyType: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];

    const newFilters = { ...filters, amenities: newAmenities };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleView = () => {
    const newView = view === "grid" ? "map" : "grid";
    setView(newView);
    onViewToggle(newView);
  };

  const formatDateRange = () => {
    const { from, to } = filters.dateRange;
    if (from && to) {
      return `${format(from, "MMM d")} - ${format(to, "MMM d, yyyy")}`;
    }
    if (from) {
      return `${format(from, "MMM d, yyyy")} - ?`;
    }
    return "Select dates";
  };

  const amenitiesList = [
    "Wi-Fi",
    "Kitchen",
    "Washer",
    "Dryer",
    "Air conditioning",
    "Heating",
    "Dedicated workspace",
    "TV",
    "Hair dryer",
    "Iron",
    "Pool",
    "Hot tub",
    "Free parking",
    "EV charger",
    "Crib",
    "Gym",
    "BBQ grill",
    "Breakfast",
    "Indoor fireplace",
    "Smoking allowed",
    "Beachfront",
    "Waterfront",
    "Ski-in/ski-out",
  ];

  const propertyTypes = [
    { value: "any", label: "Any type" },
    { value: "house", label: "House" },
    { value: "apartment", label: "Apartment" },
    { value: "guesthouse", label: "Guesthouse" },
    { value: "hotel", label: "Hotel" },
    { value: "cabin", label: "Cabin" },
    { value: "villa", label: "Villa" },
    { value: "tent", label: "Tent" },
    { value: "boat", label: "Boat" },
  ];

  return (
    <div className="w-full bg-white border-b border-gray-200 sticky top-0 z-10 px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-4">
          {/* Location Search */}
          <div className="relative w-full md:w-1/4">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <MapPin className="h-4 w-4 text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Where to?"
              className="pl-10"
              value={filters.location}
              onChange={handleLocationChange}
            />
          </div>

          {/* Date Range Picker */}
          <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-auto justify-start text-left font-normal"
              >
                <Calendar className="mr-2 h-4 w-4" />
                <span>{formatDateRange()}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                initialFocus
                mode="range"
                defaultMonth={filters.dateRange.from}
                selected={filters.dateRange}
                onSelect={handleDateRangeChange}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>

          {/* Guests Selector */}
          <Popover open={isGuestsOpen} onOpenChange={setIsGuestsOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-auto justify-start text-left font-normal"
              >
                <Users className="mr-2 h-4 w-4" />
                <span>
                  {filters.guests} {filters.guests === 1 ? "Guest" : "Guests"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56" align="start">
              <div className="space-y-2">
                <h4 className="font-medium">Number of Guests</h4>
                <Select
                  value={filters.guests.toString()}
                  onValueChange={handleGuestsChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select number of guests" />
                  </SelectTrigger>
                  <SelectContent>
                    {[
                      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
                    ].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </PopoverContent>
          </Popover>

          {/* Property Type Filter */}
          <Popover
            open={isPropertyTypeOpen}
            onOpenChange={setIsPropertyTypeOpen}
          >
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-auto justify-start text-left font-normal"
              >
                <Home className="mr-2 h-4 w-4" />
                <span>
                  {propertyTypes.find((p) => p.value === filters.propertyType)
                    ?.label || "Property Type"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56" align="start">
              <div className="space-y-2">
                <h4 className="font-medium">Property Type</h4>
                <Select
                  value={filters.propertyType}
                  onValueChange={handlePropertyTypeChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select property type" />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </PopoverContent>
          </Popover>

          {/* Amenities Filter */}
          <Popover open={isAmenitiesOpen} onOpenChange={setIsAmenitiesOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full md:w-auto justify-start text-left font-normal"
              >
                <Filter className="mr-2 h-4 w-4" />
                <span>
                  Amenities{" "}
                  {filters.amenities.length > 0 &&
                    `(${filters.amenities.length})`}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="start">
              <div className="space-y-4">
                <h4 className="font-medium">Amenities</h4>
                <div className="grid grid-cols-2 gap-2">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox
                        id={`amenity-${amenity}`}
                        checked={filters.amenities.includes(amenity)}
                        onCheckedChange={() => handleAmenityToggle(amenity)}
                      />
                      <Label htmlFor={`amenity-${amenity}`}>{amenity}</Label>
                    </div>
                  ))}
                </div>
                {filters.amenities.length > 0 && (
                  <div className="pt-2">
                    <Separator className="my-2" />
                    <div className="flex flex-wrap gap-1 mt-2">
                      {filters.amenities.map((amenity) => (
                        <Badge
                          key={amenity}
                          variant="outline"
                          className="cursor-pointer"
                          onClick={() => handleAmenityToggle(amenity)}
                        >
                          {amenity} ×
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </PopoverContent>
          </Popover>

          {/* View Toggle Button */}
          <Button
            variant="outline"
            className="w-full md:w-auto ml-auto"
            onClick={toggleView}
          >
            Show {view === "grid" ? "Map" : "Grid"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;
