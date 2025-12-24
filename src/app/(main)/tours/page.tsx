"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { tourPackages } from "@/lib/data";

export default function ToursPage() {
  const handleBooking = (country: string) => {
    const message = `
      *استفسار عن باقة سياحية*

      أرغب في الحصول على تفاصيل إضافية حول الباقة السياحية إلى *${country}*.
    `;
    const whatsappUrl = `https://wa.me/966123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="container py-6">
      <div className="text-center mb-8">
        <h1 className="font-headline text-3xl font-bold">الباقات السياحية</h1>
        <p className="text-muted-foreground">اكتشف العالم مع باقاتنا السياحية المتنوعة.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tourPackages.map((pkg) => (
          <Card key={pkg.country} className="overflow-hidden flex flex-col">
            {pkg.image && (
                <div className="relative h-48 w-full">
                <Image
                    src={pkg.image.imageUrl}
                    alt={pkg.country}
                    fill
                    className="object-cover"
                    data-ai-hint={pkg.image.imageHint}
                />
                </div>
            )}
            <CardContent className="p-4 flex-1">
              <h3 className="font-headline text-xl font-bold">{pkg.country}</h3>
              <p className="text-muted-foreground text-sm">{pkg.days} أيام / {pkg.days - 1} ليالي</p>
            </CardContent>
            <CardFooter className="p-4 flex justify-between items-center">
              <span className="font-bold text-primary text-lg">{pkg.price}</span>
              <Button variant="secondary" onClick={() => handleBooking(pkg.country)}>تفاصيل وحجز</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
