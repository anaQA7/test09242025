import React from "react";
import PropertyCard from "./PropertyCard";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  images: string[];
  isSuperhost?: boolean;
  beds?: number;
  baths?: number;
}

interface PropertyGridProps {
  properties?: Property[];
  isLoading?: boolean;
}

const PropertyGrid = ({
  properties = [],
  isLoading = false,
}: PropertyGridProps) => {
  // Default properties for when none are provided
  const defaultProperties: Property[] = [
    {
      id: "1",
      title: "Modern Apartment with City View",
      location: "New York, NY",
      price: 150,
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      ],
      isSuperhost: true,
      beds: 2,
      baths: 1,
    },
    {
      id: "2",
      title: "Cozy Beach House",
      location: "Malibu, CA",
      price: 320,
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
      ],
      beds: 3,
      baths: 2,
    },
    {
      id: "3",
      title: "Mountain Retreat Cabin",
      location: "Aspen, CO",
      price: 250,
      rating: 4.7,
      images: [
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      ],
      isSuperhost: true,
      beds: 4,
      baths: 2,
    },
    {
      id: "4",
      title: "Downtown Loft",
      location: "Chicago, IL",
      price: 175,
      rating: 4.6,
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      ],
      beds: 1,
      baths: 1,
    },
    {
      id: "5",
      title: "Lakeside Cottage",
      location: "Lake Tahoe, CA",
      price: 280,
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      ],
      isSuperhost: true,
      beds: 3,
      baths: 2,
    },
    {
      id: "6",
      title: "Historic Townhouse",
      location: "Boston, MA",
      price: 210,
      rating: 4.7,
      images: [
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
      ],
      beds: 2,
      baths: 1.5,
    },
    {
      id: "7",
      title: "Luxury Penthouse",
      location: "Miami, FL",
      price: 450,
      rating: 5.0,
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      ],
      isSuperhost: true,
      beds: 3,
      baths: 3,
    },
    {
      id: "8",
      title: "Rustic Farmhouse",
      location: "Nashville, TN",
      price: 195,
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80",
      ],
      beds: 4,
      baths: 2,
    },
  ];

  const displayProperties =
    properties.length > 0 ? properties : defaultProperties;

  if (isLoading) {
    return (
      <div className="bg-white p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array(8)
            .fill(0)
            .map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg h-64 mb-2"></div>
                <div className="bg-gray-200 h-4 w-3/4 mb-2"></div>
                <div className="bg-gray-200 h-4 w-1/2"></div>
              </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayProperties.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            title={property.title}
            location={property.location}
            price={property.price}
            rating={property.rating}
            images={property.images}
            isSuperhost={property.isSuperhost}
            beds={property.beds}
            baths={property.baths}
          />
        ))}
      </div>
    </div>
  );
};

export default PropertyGrid;
