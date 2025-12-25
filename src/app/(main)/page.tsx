import Image from "next/image";
import Link from "next/link";
import { Plane, Bus, Map } from "lucide-react";
import { KaabaIcon, Logo } from "@/components/icons";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { specialOffers, services, bestOffers } from "@/lib/data";

const iconMap: { [key: string]: React.ElementType } = {
  Plane,
  Bus,
  Kaaba: KaabaIcon,
  Map,
};

export default function HomePage() {
  return (
    <div className="container py-6">
      <section className="mb-8">
        <Carousel className="w-full" opts={{ loop: true, direction: 'rtl' }}>
          <CarouselContent>
            {specialOffers.map((offer) => (
              <CarouselItem key={offer.id}>
                <Card className="overflow-hidden border-0">
                  <div className="relative h-48 w-full md:h-64">
                    {offer.image && (
                      <Image
                        src={offer.image.imageUrl}
                        alt={offer.title}
                        fill
                        className="object-cover"
                        data-ai-hint={offer.image.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 right-0 p-6">
                      <h2 className="font-headline text-2xl font-bold text-white">{offer.title}</h2>
                      <p className="text-white/90">{offer.description}</p>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute start-4" />
          <CarouselNext className="absolute end-4" />
        </Carousel>
      </section>

      <section className="relative overflow-hidden mb-8 py-4 bg-muted">
        <div className="flex animate-marquee">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex-shrink-0 mx-4">
              <Logo className="h-10 opacity-70" />
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="font-headline text-2xl font-bold mb-4">خدماتنا</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Link href={service.href} key={service.name}>
                <Card className="text-center hover:bg-muted transition-colors">
                  <CardContent className="p-6 flex flex-col items-center justify-center">
                    <Icon className="h-10 w-10 text-primary mb-2" />
                    <p className="font-semibold">{service.name}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-2xl font-bold mb-4">أفضل العروض</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestOffers.map((offer) => (
            <Card key={offer.id} className="overflow-hidden flex flex-col">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  {offer.image && (
                     <Image
                      src={offer.image.imageUrl}
                      alt={offer.title}
                      fill
                      className="object-cover"
                      data-ai-hint={offer.image.imageHint}
                    />
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-1">
                <h3 className="font-headline text-lg font-bold">{offer.title}</h3>
                <p className="text-muted-foreground text-sm">{offer.description}</p>
              </CardContent>
              <CardFooter className="p-4">
                <Button variant="secondary" className="w-full">حجز الآن</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
