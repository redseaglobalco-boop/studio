"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users } from "lucide-react";
import { Plane } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function FlightsPage() {
  const [date, setDate] = useState<Date | undefined>();
  const { toast } = useToast();
  
  useEffect(() => {
    // We are setting the date on the client side to avoid hydration mismatch
    setDate(new Date());
  }, []);

  const handleBooking = () => {
    const message = `
      *طلب حجز طيران جديد*

      *شركة الطيران:* الخطوط السعودية
      *من:* جدة
      *إلى:* القاهرة
      *تاريخ السفر:* ${date ? format(date, "PPP") : "غير محدد"}
      *عدد المسافرين:* 1

      الرجاء تأكيد الحجز.
    `;
    const whatsappUrl = `https://wa.me/966123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "جاري البحث...",
      description: "تم العثور على نتائج. يمكنك الآن الحجز.",
    });
  };

  return (
    <div className="container py-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">حجز تذاكر الطيران</CardTitle>
          <CardDescription>ابحث عن أفضل أسعار رحلات الطيران واحجز بسهولة.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>شركة الطيران</Label>
                <Select dir="rtl">
                  <SelectTrigger>
                    <SelectValue placeholder="اختر شركة الطيران" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="saudia">الخطوط السعودية</SelectItem>
                    <SelectItem value="flynas">طيران ناس</SelectItem>
                    <SelectItem value="flyadeal">طيران أديل</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label>من (مدينة / دولة)</Label>
                <Select dir="rtl">
                  <SelectTrigger>
                    <SelectValue placeholder="اختر مدينة المغادرة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jeddah">جدة</SelectItem>
                    <SelectItem value="riyadh">الرياض</SelectItem>
                    <SelectItem value="dammam">الدمام</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>إلى (مدينة / دولة)</Label>
                 <Select dir="rtl">
                  <SelectTrigger>
                    <SelectValue placeholder="اختر مدينة الوصول" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cairo">القاهرة</SelectItem>
                    <SelectItem value="dubai">دبي</SelectItem>
                    <SelectItem value="istanbul">اسطنبول</SelectItem>
                    <SelectItem value="london">لندن</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>تاريخ السفر</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-right font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="ml-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>اختر تاريخ</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>عدد المسافرين</Label>
                <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="number" placeholder="1" className="pr-10" />
                </div>
              </div>
            </div>
            <Button type="submit" className="w-full" size="lg">بحث</Button>
          </form>

          <div className="mt-8 border-t pt-8">
            <h3 className="font-headline text-xl font-bold mb-4">نتائج البحث</h3>
            <Card>
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-4">
                         <div className="bg-muted p-3 rounded-lg">
                            <Plane className="h-6 w-6 text-primary"/>
                        </div>
                        <div>
                            <p className="font-bold">الخطوط السعودية</p>
                            <p className="text-sm text-muted-foreground">الإقلاع: 10:00 ص - الوصول: 12:30 م</p>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                         <p className="font-bold text-lg text-primary">850 SAR</p>
                         <Button onClick={handleBooking} className="w-full sm:w-auto">حجز</Button>
                    </div>
                </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
