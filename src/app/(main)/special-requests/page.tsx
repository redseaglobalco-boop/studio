"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function SpecialRequestsPage() {
    const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const requestType = formData.get("request-type");
    const description = formData.get("description");

    const message = `
      *طلب خاص جديد*

      *نوع الطلب:* ${requestType}
      *الوصف:*
      ${description}

      تم إرفاق ملفات إضافية إن وجدت.
    `;
    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };


  return (
    <div className="container py-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">الطلبات الخاصة</CardTitle>
          <CardDescription>لم تجد ما تبحث عنه؟ أرسل لنا طلبك الخاص وسنعمل على توفيره.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label>نوع الطلب</Label>
              <Select dir="rtl" name="request-type">
                <SelectTrigger>
                  <SelectValue placeholder="اختر نوع الطلب" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vip-flight">حجز طيران خاص</SelectItem>
                  <SelectItem value="group-tour">باقة سياحية لمجموعة</SelectItem>
                  <SelectItem value="custom-transport">ترتيبات نقل خاصة</SelectItem>
                  <SelectItem value="other">طلب آخر</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">وصف تفصيلي</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="صف طلبك بالتفصيل، مثل الوجهة، عدد الأفراد، الميزانية، وأي متطلبات أخرى..."
                rows={6}
                required
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="attachments">إرفاق ملفات (اختياري)</Label>
              <Input id="attachments" name="attachments" type="file" className="file:ml-4 file:font-semibold file:text-primary"/>
              <p className="text-xs text-muted-foreground">يمكنك إرفاق صور، جداول رحلات، أو أي مستندات أخرى.</p>
            </div>
            <Button type="submit" className="w-full" size="lg">إرسال الطلب</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
