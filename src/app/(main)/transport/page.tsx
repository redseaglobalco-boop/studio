"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TransportPage() {
  const [serviceType, setServiceType] = useState("السفر");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const from = formData.get("from-city");
    const to = formData.get("to-city");
    const selectedService = formData.get("service-type");
    const passengers = formData.get("passengers");

    let message = `
      *طلب خدمة نقل بري جديدة*

      *الاسم:* ${name}
      *رقم الهاتف:* ${phone}
      *مكان الانطلاق:* ${from}
      *مكان الوصول:* ${to}
      *الخدمة المطلوبة:* ${selectedService}
      *عدد الركاب:* ${passengers}
    `;

    if (selectedService === "السفر") {
        message += `
      تم إرفاق صورة الجواز.`;
    }

    message += `

      الرجاء التواصل لتأكيد الطلب.
    `;

    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message.trim())}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="container py-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">خدمات النقل البري</CardTitle>
          <CardDescription>اطلب خدمة السفر أو إنجاز المعاملات بسهولة.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم الكامل</Label>
                <Input id="name" name="name" placeholder="ادخل اسمك الكامل" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">رقم الهاتف</Label>
                <Input id="phone" name="phone" placeholder="ادخل رقم هاتفك" type="tel" required />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from-city">مكان الانطلاق</Label>
                <Input id="from-city" name="from-city" placeholder="مثال: صنعاء" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="to-city">مكان الوصول</Label>
                <Input id="to-city" name="to-city" placeholder="مثال: الرياض" required />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label>نوع الخدمة المطلوبة</Label>
                <Select dir="rtl" name="service-type" defaultValue={serviceType} onValueChange={setServiceType}>
                  <SelectTrigger><SelectValue placeholder="اختر نوع الخدمة" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="السفر">السفر</SelectItem>
                    <SelectItem value="قطع جواز">قطع جواز</SelectItem>
                    <SelectItem value="قطع بطاقة الكترونية">قطع بطاقة الكترونية</SelectItem>
                  </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="passengers">عدد الركاب</Label>
                <Input id="passengers" type="number" name="passengers" placeholder="1" defaultValue="1" required/>
              </div>
            </div>

            {serviceType === 'السفر' && (
              <div className="space-y-2">
                <Label htmlFor="passport">إرفاق صورة الجواز</Label>
                <Input id="passport" name="passport" type="file" className="file:ml-4 file:font-semibold file:text-primary" />
                <p className="text-xs text-muted-foreground">مطلوب فقط في حالة السفر.</p>
              </div>
            )}

            <Button type="submit" className="w-full" size="lg">إرسال الطلب</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
