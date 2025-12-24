"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

const cities = [
  { value: "sanaa", label: "صنعاء" },
  { value: "aden", label: "عدن" },
  { value: "taiz", label: "تعز" },
  { value: "hodeidah", label: "الحديدة" },
  { value: "ib", label: "إب" },
  { value: "riyadh", label: "الرياض" },
  { value: "jeddah", label: "جدة" },
  { value: "dammam", label: "الدمام" },
  { value: "makkah", label: "مكة المكرمة" },
  { value: "madinah", label: "المدينة المنورة" },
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
          <ChevronsUpDown className="mr-auto h-4 w-4 shrink-0 opacity-50" />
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
                  value={item.label} 
                  onSelect={(currentLabel) => {
                    const selectedValue = items.find(i => i.label === currentLabel)?.value || "";
                    onSelect(selectedValue === value ? "" : selectedValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "ml-2 h-4 w-4",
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


export default function TransportPage() {
  const [serviceType, setServiceType] = useState("السفر");
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const selectedService = formData.get("service-type");
    const passengers = formData.get("passengers");

    let message = `
      *طلب خدمة نقل بري جديدة*

      *الاسم:* ${name}
      *رقم الهاتف:* ${phone}
      *مكان الانطلاق:* ${cities.find(c => c.value === fromCity)?.label || 'غير محدد'}
      *مكان الوصول:* ${cities.find(c => c.value === toCity)?.label || 'غير محدد'}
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
                <Label>مكان الانطلاق (مدينة)</Label>
                 <Combobox
                  items={cities}
                  placeholder="اختر مدينة الانطلاق"
                  emptyMessage="لم يتم العثور على مدينة."
                  value={fromCity}
                  onSelect={setFromCity}
                />
              </div>
              <div className="space-y-2">
                <Label>مكان الوصول (مدينة)</Label>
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

    