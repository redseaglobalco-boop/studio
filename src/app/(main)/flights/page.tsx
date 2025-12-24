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

const cities = [
  { value: "sanaa", label: "صنعاء" },
  { value: "aden", label: "عدن" },
  { value: "riyadh", label: "الرياض" },
  { value: "jeddah", label: "جدة" },
  { value: "dammam", label: "الدمام" },
  { value: "cairo", label: "القاهرة" },
  { value: "dubai", label: "دبي" },
  { value: "istanbul", label: "اسطنبول" },
  { value: "london", label: "لندن" },
  { value: "amman", label: "عمان" },
  { value: "mumbai", label: "مومباي" },
];

function Combobox({
  items,
  placeholder,
  emptyMessage,
  value,
  onSelect,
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
          <CommandList>
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.label}
                  onSelect={() => {
                    onSelect(item.value === value ? "" : item.value);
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


export default function FlightsPage() {
  const [date, setDate] = useState<Date | undefined>();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');

  useEffect(() => {
    // We are setting the date on the client side to avoid hydration mismatch
    setDate(new Date());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const passengers = formData.get("passengers");
    const airline = formData.get("airline");

    const message = `
      *طلب حجز طيران جديد*

      *الاسم:* ${name}
      *رقم الهاتف:* ${phone}

      *شركة الطيران:* ${airline || 'غير محدد'}
      *من:* ${cities.find(c => c.value === fromCity)?.label || 'غير محدد'}
      *إلى:* ${cities.find(c => c.value === toCity)?.label || 'غير محدد'}
      *تاريخ السفر:* ${date ? format(date, "PPP") : "غير محدد"}
      *عدد المسافرين:* ${passengers}

      الرجاء تأكيد الحجز.
    `;
    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="container py-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">حجز تذاكر الطيران</CardTitle>
          <CardDescription>ابحث عن أفضل أسعار رحلات الطيران واحجز بسهولة.</CardDescription>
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
                <Label>شركة الطيران</Label>
                <Select dir="rtl" name="airline">
                  <SelectTrigger>
                    <SelectValue placeholder="اختر شركة الطيران" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="saudia">الخطوط السعودية</SelectItem>
                    <SelectItem value="yemenia">الخطوط الجوية اليمنية</SelectItem>
                    <SelectItem value="flynas">طيران ناس</SelectItem>
                    <SelectItem value="flyadeal">طيران أديل</SelectItem>
                    <SelectItem value="emirates">طيران الإمارات</SelectItem>
                    <SelectItem value="qatar-airways">الخطوط الجوية القطرية</SelectItem>
                    <SelectItem value="other">أخرى</SelectItem>
                  </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="passengers">عدد المسافرين</Label>
                <Input id="passengers" type="number" name="passengers" placeholder="1" defaultValue="1" required/>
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
            </div>

            <Button type="submit" className="w-full" size="lg">إرسال طلب الحجز</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
