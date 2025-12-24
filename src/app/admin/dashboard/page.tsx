"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/admin/page-header"
import { DollarSign, Users, Bus, Plane } from "lucide-react"

export default function DashboardPage() {
  const data = [
    { name: "يناير", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "فبراير", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "مارس", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "ابريل", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "مايو", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "يونيو", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "يوليو", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "اغسطس", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "سبتمبر", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "اكتوبر", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "نوفمبر", total: Math.floor(Math.random() * 5000) + 1000 },
    { name: "ديسمبر", total: Math.floor(Math.random() * 5000) + 1000 },
  ]

  return (
    <>
      <PageHeader title="لوحة التحكم" description="نظرة عامة على نشاطك التجاري." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الإيرادات</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45,231.89 SAR</div>
            <p className="text-xs text-muted-foreground">+20.1% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">حجوزات الطيران</CardTitle>
            <Plane className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-muted-foreground">+180.1% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">حجوزات النقل</CardTitle>
            <Bus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+12,234</div>
            <p className="text-xs text-muted-foreground">+19% من الشهر الماضي</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">عملاء جدد</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">+201 منذ الأسبوع الماضي</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>نظرة عامة</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={data}>
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value / 1000}K`}
                />
                <Bar
                  dataKey="total"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
