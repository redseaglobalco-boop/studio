"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/admin/page-header"
import { toast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "تم الحفظ!",
      description: "تم تحديث الإعدادات بنجاح.",
    })
  }

  return (
    <>
      <PageHeader title="الإعدادات العامة" description="تحكم في الإعدادات الأساسية للتطبيق." />
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>إعدادات التواصل</CardTitle>
            <CardDescription>
              تحديث أرقام واتساب المستخدمة في التطبيق.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="whatsapp-flights">مسؤول الطيران</Label>
              <Input id="whatsapp-flights" defaultValue="+966123456789" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp-transport">مسؤول النقل</Label>
              <Input id="whatsapp-transport" defaultValue="+966123456788" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp-hajj">مسؤول الحج والعمرة</Label>
              <Input id="whatsapp-hajj" defaultValue="+966123456787" />
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button>حفظ التغييرات</Button>
          </CardFooter>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>إعدادات الهوية</CardTitle>
            <CardDescription>
              تغيير اسم وشعار التطبيق.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="app-name">اسم التطبيق</Label>
              <Input id="app-name" defaultValue="درب البحر الأحمر" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="logo">شعار التطبيق</Label>
              <Input id="logo" type="file" />
            </div>
          </CardContent>
           <CardFooter className="border-t px-6 py-4">
            <Button>حفظ التغييرات</Button>
          </CardFooter>
        </Card>
      </form>
    </>
  );
}
