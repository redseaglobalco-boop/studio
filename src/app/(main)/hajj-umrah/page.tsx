"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { hajjUmrahPackages } from "@/lib/data";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

function RegistrationForm({ packageType }: { packageType: string }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name");
    const phone = formData.get("phone");

    const message = `
      *طلب تسجيل في باقة*

      *نوع الباقة:* ${packageType}
      *الاسم:* ${name}
      *رقم الهاتف:* ${phone}
    `;
    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">الاسم الكامل</Label>
        <Input id="name" name="name" placeholder="ادخل اسمك" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">رقم الهاتف</Label>
        <Input id="phone" name="phone" placeholder="ادخل رقم هاتفك" type="tel" required />
      </div>
      <Button type="submit" className="w-full">تسجيل الآن</Button>
    </form>
  );
}

export default function HajjUmrahPage() {
    const [visaType, setVisaType] = useState("عمرة");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const name = formData.get("name") as string;
        const phone = formData.get("phone");
    
        let message = `
*طلب جديد: حج/عمرة*

*الاسم:* ${name}
*رقم الهاتف:* ${phone}
*نوع التأشيرة:* ${visaType}
`;
    
        message += `\nالرجاء التواصل لتأكيد الطلب.`;
    
        const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message.trim())}`;
        window.open(whatsappUrl, "_blank");
      };


  return (
    <div className="container py-6 space-y-8">
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">تسجيل لبرامج الحج والعمرة</CardTitle>
          <CardDescription>املأ النموذج لطلب تأشيرة حج أو عمرة، وسنتواصل معك.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name-main">الاسم الكامل</Label>
                <Input id="name-main" name="name" placeholder="ادخل اسمك الكامل" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone-main">رقم الهاتف</Label>
                <Input id="phone-main" name="phone" placeholder="ادخل رقم هاتفك" type="tel" required />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label>نوع التأشيرة</Label>
                <Select dir="rtl" name="visa-type" value={visaType} onValueChange={setVisaType}>
                  <SelectTrigger><SelectValue placeholder="اختر نوع التأشيرة" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="حج">حج</SelectItem>
                    <SelectItem value="عمرة">عمرة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg">إرسال الطلب</Button>
          </form>
        </CardContent>
      </Card>


      <div className="text-center">
        <h2 className="font-headline text-2xl font-bold">باقاتنا المميزة</h2>
        <p className="text-muted-foreground">اختر الباقة التي تناسبك لرحلة إيمانية لا تنسى.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hajjUmrahPackages.map((pkg) => (
          <Card key={pkg.type} className="flex flex-col">
            {pkg.image && (
              <CardHeader className="p-0">
                <Image
                  src={pkg.image.imageUrl}
                  alt={pkg.type}
                  width={600}
                  height={400}
                  className="rounded-t-lg object-cover aspect-[3/2]"
                  data-ai-hint={pkg.image.imageHint}
                />
              </CardHeader>
            )}
            <CardContent className="p-6 flex-1">
              <h3 className="font-headline text-xl font-bold">{pkg.type}</h3>
              <p className="text-2xl font-bold text-primary my-2">{pkg.price}</p>
              <p className="text-muted-foreground font-semibold">{pkg.duration}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {pkg.services.map((service) => (
                  <li key={service} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="p-6">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full" size="lg">تسجيل في الباقة</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="font-headline">تسجيل في {pkg.type}</DialogTitle>
                    <DialogDescription>
                      أكمل بياناتك وسيقوم أحد ممثلينا بالتواصل معك.
                    </DialogDescription>
                  </DialogHeader>
                  <RegistrationForm packageType={pkg.type} />
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
