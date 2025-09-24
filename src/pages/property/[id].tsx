import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Star,
  MapPin,
  Users,
  Home,
  Wifi,
  Car,
  Utensils,
  Tv,
  Wind,
  Check,
} from "lucide-react";

const PropertyDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [guestCount, setGuestCount] = useState(1);

  // Mock property data - in a real app, this would be fetched based on the ID
  const property = {
    id: id || "1",
    title: "Luxury Beachfront Villa with Private Pool",
    description:
      "Escape to this stunning beachfront villa with breathtaking ocean views. This spacious property features a private infinity pool, modern amenities, and direct beach access. Perfect for families or groups looking for a luxurious getaway.",
    location: "Malibu, California",
    price: 350,
    rating: 4.92,
    reviewCount: 128,
    host: {
      name: "Sarah Johnson",
      joinedDate: "January 2018",
      responseRate: 99,
      isSuperhost: true,
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    },
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-05f41cefd1b1?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    amenities: [
      { name: "Wi-Fi", icon: <Wifi className="h-4 w-4" /> },
      { name: "Free parking", icon: <Car className="h-4 w-4" /> },
      { name: "Kitchen", icon: <Utensils className="h-4 w-4" /> },
      { name: "TV", icon: <Tv className="h-4 w-4" /> },
      { name: "Air conditioning", icon: <Wind className="h-4 w-4" /> },
      { name: "Private pool", icon: <Check className="h-4 w-4" /> },
      { name: "Beach access", icon: <Check className="h-4 w-4" /> },
      { name: "Ocean view", icon: <Check className="h-4 w-4" /> },
    ],
    details: {
      guests: 8,
      bedrooms: 4,
      beds: 5,
      baths: 3.5,
    },
    reviews: [
      {
        id: "1",
        user: {
          name: "Michael",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
        },
        date: "August 2023",
        rating: 5,
        comment:
          "Absolutely stunning property! The views are even better than the pictures. We had an amazing stay and will definitely be back.",
      },
      {
        id: "2",
        user: {
          name: "Jennifer",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
        },
        date: "July 2023",
        rating: 5,
        comment:
          "Perfect location and beautiful home. The host was very responsive and made our stay special with thoughtful touches.",
      },
      {
        id: "3",
        user: {
          name: "David",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        },
        date: "June 2023",
        rating: 4,
        comment:
          "Great property with amazing views. The only small issue was the WiFi was a bit spotty, but we were there to disconnect anyway.",
      },
    ],
  };

  // Calculate total price (price per night * 5 nights + cleaning fee + service fee)
  const nightCount = 5;
  const cleaningFee = 150;
  const serviceFee = property.price * nightCount * 0.15;
  const totalPrice = property.price * nightCount + cleaningFee + serviceFee;

  return (
    <div className="bg-white min-h-screen">
      {/* Property Images Carousel */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{property.rating}</span>
            <span className="text-gray-500">
              ({property.reviewCount} reviews)
            </span>
            <span className="mx-2">•</span>
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">{property.location}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">Share</Button>
            <Button variant="outline">Save</Button>
          </div>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {property.images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <img
                    src={image}
                    alt={`Property image ${index + 1}`}
                    className="rounded-lg object-cover w-full aspect-[4/3]"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </div>

      {/* Property Details and Booking */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Property Details */}
          <div className="lg:w-2/3">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-semibold">
                  Hosted by {property.host.name}
                </h2>
                <p className="text-gray-600">
                  {property.details.guests} guests • {property.details.bedrooms}{" "}
                  bedrooms •{property.details.beds} beds •{" "}
                  {property.details.baths} baths
                </p>
              </div>
              <div className="flex items-center">
                <Avatar className="h-14 w-14">
                  <AvatarImage
                    src={property.host.avatar}
                    alt={property.host.name}
                  />
                  <AvatarFallback>
                    {property.host.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {property.host.isSuperhost && (
                  <Badge className="ml-2">Superhost</Badge>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Property Description */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">About this place</h3>
              <p className="text-gray-700">{property.description}</p>
            </div>

            <Separator className="my-6" />

            {/* Amenities */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">
                What this place offers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {amenity.icon}
                    <span>{amenity.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Reviews */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{property.rating}</span>
                <span className="text-gray-500">
                  ({property.reviewCount} reviews)
                </span>
              </div>

              <div className="space-y-6">
                {property.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-gray-200 pb-6"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Avatar>
                        <AvatarImage
                          src={review.user.avatar}
                          alt={review.user.name}
                        />
                        <AvatarFallback>
                          {review.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{review.user.name}</p>
                        <p className="text-gray-500 text-sm">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {Array(review.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:w-1/3">
            <Card className="sticky top-8">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold">
                      ${property.price}
                    </span>
                    <span className="text-gray-600"> night</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span>{property.rating}</span>
                    <span className="text-gray-500">
                      ({property.reviewCount})
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="dates">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="dates">Dates</TabsTrigger>
                    <TabsTrigger value="guests">Guests</TabsTrigger>
                  </TabsList>
                  <TabsContent value="dates" className="space-y-4">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border"
                    />
                  </TabsContent>
                  <TabsContent value="guests" className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="font-medium">Adults</label>
                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              setGuestCount(Math.max(1, guestCount - 1))
                            }
                            disabled={guestCount <= 1}
                          >
                            -
                          </Button>
                          <span>{guestCount}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              setGuestCount(
                                Math.min(
                                  property.details.guests,
                                  guestCount + 1,
                                ),
                              )
                            }
                            disabled={guestCount >= property.details.guests}
                          >
                            +
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-gray-500" />
                        <span className="text-gray-600">
                          This place has a maximum of {property.details.guests}{" "}
                          guests
                        </span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="mt-6 space-y-4">
                  <div className="flex justify-between">
                    <span className="underline">
                      ${property.price} x {nightCount} nights
                    </span>
                    <span>${property.price * nightCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="underline">Cleaning fee</span>
                    <span>${cleaningFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="underline">Service fee</span>
                    <span>${serviceFee.toFixed(0)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold">
                    <span>Total before taxes</span>
                    <span>${totalPrice.toFixed(0)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg">
                  Reserve
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>

      {/* Location Map Placeholder */}
      <div className="container mx-auto px-4 py-8">
        <h3 className="text-xl font-semibold mb-4">Where you'll be</h3>
        <div className="bg-gray-200 rounded-lg h-80 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="h-8 w-8 mx-auto mb-2 text-gray-500" />
            <p className="text-gray-700">{property.location}</p>
            <p className="text-gray-500">Map view would be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailPage;
