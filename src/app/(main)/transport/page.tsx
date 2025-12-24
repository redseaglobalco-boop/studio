"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TransportPage() {
  const [date, setDate] = useState<Date | undefined>();

  useEffect(() => {
    setDate(new Date());
  }, []);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const from = formData.get("from-city");
    const to = formData.get("to-city");
    const departureTime = formData.get("departure-time");
    const passengers = formData.get("passengers");

    const message = `
      *طلب حجز نقل بري جديد*

      *الاسم:* ${name}
      *رقم الهاتف:* ${phone}
      *من:* ${from}
      *إلى:* ${to}
      *تاريخ السفر:* ${date ? format(date, "PPP") : "غير محدد"}
      *وقت الانطلاق:* ${departureTime}
      *عدد الركاب:* ${passengers}

      تم إرفاق صور المستندات.
    `;
    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="container py-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">حجز النقل البري</CardTitle>
          <CardDescription>احجز مقعدك للسفر بين محافظات اليمن والسعودية.</CardDescription>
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
                <Label>من</Label>
                <Select dir="rtl" name="from-city" defaultValue="sanaa">
                  <SelectTrigger><SelectValue placeholder="اختر مدينة الانطلاق" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sanaa">صنعاء</SelectItem>
                    <SelectItem value="aden">عدن</SelectItem>
                    <SelectItem value="taiz">تعز</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>إلى</Label>
                <Select dir="rtl" name="to-city" defaultValue="riyadh">
                  <SelectTrigger><SelectValue placeholder="اختر مدينة الوصول" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="riyadh">الرياض</SelectItem>
                    <SelectItem value="jeddah">جدة</SelectItem>
                    <SelectItem value="dammam">الدمام</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>تاريخ السفر</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant={"outline"} className={cn("w-full justify-start text-right font-normal", !date && "text-muted-foreground")}>
                      <CalendarIcon className="ml-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>اختر تاريخ</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={date} onSelect={setDate} initialFocus /></PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>وقت الانطلاق</Label>
                <Input type="time" name="departure-time" defaultValue="08:00" />
              </div>
               <div className="space-y-2">
                <Label>عدد الركاب</Label>
                <Input type="number" name="passengers" placeholder="1" defaultValue="1" />
              </div>
            </div>

            <div className="space-y-4">
                <h3 className="font-medium">المرفقات</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="passport">صورة جواز السفر</Label>
                        <Input id="passport" type="file" className="file:ml-4 file:font-semibold file:text-primary"/>
                    </div>
                </div>
            </div>

            <Button type="submit" className="w-full" size="lg">احجز الآن</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
