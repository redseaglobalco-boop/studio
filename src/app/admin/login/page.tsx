"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/icons";
import { ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd perform authentication here.
    // For this scaffold, we'll just navigate to the dashboard.
    router.push("/admin/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Logo className="mb-4" width={160} height={40} />
          <CardTitle className="font-headline text-2xl">تسجيل دخول المدير</CardTitle>
          <CardDescription>ادخل بياناتك للوصول إلى لوحة التحكم</CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" type="email" placeholder="admin@example.com" defaultValue="redseaglobalco@gmail.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input id="password" type="password" defaultValue="123456" required />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">دخول</Button>
          </CardFooter>
        </form>
      </Card>
       <Link href="/" className="mt-6">
        <Button variant="outline">
            <ArrowRight className="ml-2 h-4 w-4" />
            الرجوع إلى الرئيسية
        </Button>
      </Link>
    </div>
  );
}
