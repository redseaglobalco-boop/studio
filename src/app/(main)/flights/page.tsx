"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, Check, ChevronsUpDown, Plane } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "cmdk";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const cities = [
  { value: "jeddah", label: "جدة" },
  { value: "riyadh", label: "الرياض" },
  { value: "dammam", label: "الدمام" },
  { value: "cairo", label: "القاهرة" },
  { value: "dubai", label: "دبي" },
  { value: "istanbul", label: "اسطنبول" },
  { value: "london", label: "لندن" },
];

function Combobox({
  items,
  placeholder,
  emptyMessage,
  value,
  onSelect
}: {
  items: { value: string; label: string }[];
  placeholder: string;
  emptyMessage: string;
  value: string;
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value
            ? items.find((item) => item.value === value)?.label
            : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder={placeholder} />
          <CommandEmpty>{emptyMessage}</CommandEmpty>
          <CommandList>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.value}
                  onSelect={(currentValue) => {
                    onSelect(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === item.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function BookingForm({ fromCity, toCity, travelDate }: { fromCity: string, toCity: string, travelDate: Date | undefined }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name");
    const phone = formData.get("phone");

    const message = `
      *طلب حجز طيران جديد*

      *الاسم:* ${name}
      *رقم الهاتف:* ${phone}

      *شركة الطيران:* الخطوط السعودية
      *من:* ${cities.find(c => c.value === fromCity)?.label || 'غير محدد'}
      *إلى:* ${cities.find(c => c.value === toCity)?.label || 'غير محدد'}
      *تاريخ السفر:* ${travelDate ? format(travelDate, "PPP") : "غير محدد"}
      *عدد المسافرين:* 1

      تم إرفاق صورة الجواز.
      الرجاء تأكيد الحجز.
    `;
    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">الاسم الكامل</Label>
        <Input id="name" name="name" placeholder="ادخل اسمك الكامل" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">رقم الهاتف</Label>
        <Input id="phone" name="phone" placeholder="ادخل رقم هاتفك" type="tel" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="passport">صورة الجواز</Label>
        <Input id="passport" name="passport" type="file" required className="file:ml-4 file:font-semibold file:text-primary"/>
      </div>
      <Button type="submit" className="w-full">إرسال طلب الحجز</Button>
    </form>
  );
}


export default function FlightsPage() {
  const [date, setDate] = useState<Date | undefined>();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');

  const { toast } = useToast();
  
  useEffect(() => {
    // We are setting the date on the client side to avoid hydration mismatch
    setDate(new Date());
  }, []);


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
                <Combobox
                  items={cities}
                  placeholder="اختر مدينة المغادرة"
                  emptyMessage="لم يتم العثور على مدينة."
                  value={fromCity}
                  onSelect={setFromCity}
                />
              </div>
              <div className="space-y-2">
                <Label>إلى (مدينة / دولة)</Label>
                <Combobox
                  items={cities}
                  placeholder="اختر مدينة الوصول"
                  emptyMessage="لم يتم العثور على مدينة."
                  value={toCity}
                  onSelect={setToCity}
                />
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
                          <Dialog>
                            <DialogTrigger asChild>
                                <Button className="w-full sm:w-auto">حجز</Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                    <DialogTitle>إكمال الحجز</DialogTitle>
                                    <DialogDescription>
                                        الرجاء إدخال بياناتك لإرسال طلب الحجز.
                                    </DialogDescription>
                                </DialogHeader>
                                <BookingForm fromCity={fromCity} toCity={toCity} travelDate={date} />
                            </DialogContent>
                          </Dialog>
                    </div>
                </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
