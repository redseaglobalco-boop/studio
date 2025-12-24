"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, Building, FileText, Shield, Instagram, Facebook } from "lucide-react";

// WhatsApp Icon as an SVG component
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="whatsapp" className="h-5 w-5" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" {...props}><path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 .2c57.1 0 109.7 21.8 149.4 61.2 39.9 39.3 61.7 92.8 61.7 149.8 0 113.2-92.5 205.2-205.5 205.2-34.9 0-68.6-9-97.3-25.2l-10.7-6.3-71.5 18.7L69.8 368.5l-6.8-11.2c-18.9-30.9-29.2-66.5-29.2-103.1 0-113.2 92.5-205.2 205.5-205.2zM223.9 111c-62.6 0-113.5 50.9-113.5 113.5 0 21.4 6 41.8 17.3 59.9l-18.5 60.6 62.1-16.3c17.5 10.3 37.4 16.3 58.4 16.3 62.6 0 113.5-50.9 113.5-113.5S286.5 111 223.9 111zm78.6 142.1c-2.4-1.2-14.3-7.1-16.5-7.9-2.3-0.8-3.9-1.2-5.5 1.2-1.6 2.4-6.2 7.9-7.7 9.4-1.4 1.6-2.9 1.8-5.5.6-2.6-1.2-10.9-4-20.7-12.8-7.6-6.9-12.8-15.3-14.3-17.9-1.4-2.6-0.1-4 1.1-5.2s2.4-2.9 3.7-4.4c1.2-1.5 1.6-2.6 2.4-4.4.8-1.8.4-3.3-0.2-4.4s-5.5-13.2-7.6-18.1c-2-4.8-4.1-4.2-5.5-4.2-1.4 0-3 0-4.6 0-1.6 0-4.1.6-6.2 3.1-2.1 2.4-8.1 7.9-8.1 19.1 0 11.2 8.3 22.1 9.4 23.6 1.2 1.6 16.3 24.7 39.8 35.2 5.7 2.5 10.2 4.1 13.7 5.2 7.5 2.5 14.3 2.1 19.8 1.3 5.9-0.8 14.3-5.8 16.3-11.4 2-5.6 2-10.4 1.4-11.4-0.6-1z"></path></svg>
);


export default function AccountPage() {
  const openWhatsApp = (message = "مرحباً، لدي استفسار.") => {
    const whatsappUrl = `https://wa.me/967779313300?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="container py-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">حسابي والتواصل</CardTitle>
          <CardDescription>معلومات الشركة وطرق التواصل.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <Building className="h-5 w-5 text-muted-foreground" />
                <p>درب البحر الأحمر للسفريات والسياحة</p>
            </div>
             <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <p>redseaglobalco@gmail.com</p>
            </div>
             <div className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <p>+967 779 313 300</p>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-semibold">تواصل معنا</h3>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" asChild>
                    <a href="https://wa.me/967779313300" target="_blank" rel="noopener noreferrer">
                       <WhatsAppIcon />
                    </a>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                    <a href="https://www.facebook.com/redseaglobalco" target="_blank" rel="noopener noreferrer">
                        <Facebook className="h-5 w-5" />
                    </a>
                </Button>
                 <Button variant="outline" size="icon" asChild>
                    <a href="https://www.instagram.com/redseaglobalco" target="_blank" rel="noopener noreferrer">
                        <Instagram className="h-5 w-5" />
                    </a>
                </Button>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-semibold">تحتاج مساعدة؟</h3>
            <Button onClick={() => openWhatsApp()} className="w-full" size="lg">
                <Phone className="ml-2 h-4 w-4"/>
                تواصل مع خدمة العملاء عبر واتساب
            </Button>
          </div>
           <Separator />
            <div className="space-y-4">
                <Button variant="link" className="p-0 h-auto gap-2">
                    <FileText className="h-4 w-4"/>
                    سياسة الخصوصية
                </Button>
                 <Button variant="link" className="p-0 h-auto block gap-2">
                    <FileText className="h-4 w-4 inline"/>
                    شروط الاستخدام
                </Button>
            </div>
            <Separator />
             <div className="space-y-2">
                <h3 className="font-semibold">للمسؤولين</h3>
                <Link href="/admin/login" className="block">
                    <Button variant="outline" className="w-full justify-start gap-2">
                        <Shield className="h-4 w-4" />
                        تسجيل الدخول
                    </Button>
                </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
