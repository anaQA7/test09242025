import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  isSuperhost?: boolean;
  availableDates?: string;
}

const PropertyCard = ({
  id = "1",
  title = "Cozy Apartment in Downtown",
  location = "San Francisco, California",
  price = 120,
  rating = 4.85,
  reviewCount = 124,
  images = [
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  ],
  isSuperhost = true,
  availableDates = "Nov 12-17",
}: PropertyCardProps) => {
  return (
    <Link to={`/property/${id}`} className="block">
      <Card className="overflow-hidden border-none bg-white h-full hover:shadow-md transition-shadow duration-300">
        <div className="relative">
          <Carousel className="w-full">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-square relative overflow-hidden rounded-xl">
                    <img
                      src={image}
                      alt={`${title} - image ${index + 1}`}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
          </Carousel>

          {isSuperhost && (
            <Badge variant="outline" className="absolute top-3 left-3 bg-white">
              Superhost
            </Badge>
          )}
        </div>

        <CardContent className="p-4">
          <div className="flex justify-between items-start">
            <h3 className="font-medium text-base truncate">{title}</h3>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-current" />
              <span>{rating.toFixed(2)}</span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm">{location}</p>
          <p className="text-muted-foreground text-sm">{availableDates}</p>

          <div className="mt-2">
            <span className="font-semibold">${price}</span>
            <span className="text-muted-foreground"> night</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PropertyCard;
