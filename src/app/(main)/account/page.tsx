"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, Building, FileText, Shield } from "lucide-react";

export default function AccountPage() {
  const openWhatsApp = (message = "مرحباً، لدي استفسار.") => {
    const whatsappUrl = `https://wa.me/966123456789?text=${encodeURIComponent(message)}`;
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
                <p>+966 12 345 6789</p>
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <h3 className="font-semibold">تواصل معنا عبر واتساب</h3>
            <Button onClick={() => openWhatsApp()} className="w-full" size="lg">
                <Phone className="ml-2 h-4 w-4"/>
                تواصل مع خدمة العملاء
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
                        دخول لوحة التحكم
                    </Button>
                </Link>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
