"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface Invoice {
  id: string
  clientName: string
  clientEmail: string
  amount: number
  vatPercentage: number
  vatAmount: number
  total: number
  dueDate: string
  status: "paid" | "unpaid"
  createdAt: string
}

interface DashboardOverviewProps {
  invoices: Invoice[]
  user: any
  onLogout: () => void
}

export function DashboardOverview({ invoices, user, onLogout }: DashboardOverviewProps) {
  const totalInvoices = invoices.length
  const amountPaid = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.total, 0)
  const pendingPayment = invoices.filter((inv) => inv.status === "unpaid").reduce((sum, inv) => sum + inv.total, 0)
  const totalVAT = invoices.reduce((sum, inv) => sum + inv.vatAmount, 0)

  const recentInvoices = invoices.slice(-5).reverse()

  const chartData = [
    {
      name: "Working Capital",
      income: amountPaid || 0,
      expenses: pendingPayment || 0,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Input type="text" placeholder="Search..." className="w-48 bg-white border-gray-300" />
          </div>

          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>

          <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user?.email?.charAt(0).toUpperCase() || "M"}
            </div>
            <div className="hidden sm:block text-sm">
              <p className="font-semibold text-gray-900">Maglo</p>
              <p className="text-gray-600 text-xs">{user?.email || "sales@maglo.com"}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              ${invoices.reduce((sum, inv) => sum + inv.total, 0).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">{totalInvoices} invoices</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Amount Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${amountPaid.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">{invoices.filter((inv) => inv.status === "paid").length} paid</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pending Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">${pendingPayment.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">
              {invoices.filter((inv) => inv.status === "unpaid").length} pending
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{totalInvoices}</div>
            <p className="text-xs text-gray-500 mt-1">Total transactions</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-white border-gray-200 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-gray-900">Working Capital</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "0.5rem",
                    }}
                    formatter={(value) => `$${Number(value).toFixed(2)}`}
                  />
                  <Legend />
                  <Bar dataKey="income" fill="#22c55e" name="Amount Paid" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="expenses" fill="#f59e0b" name="Pending Payment" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardHeader>
            <CardTitle className="text-gray-900 text-lg">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-1">{totalInvoices}</div>
              <p className="text-sm text-gray-600">Total Invoices</p>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  {invoices.filter((inv) => inv.status === "paid").length}
                </div>
                <p className="text-sm text-gray-600">Paid Invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border-gray-200">
        <CardHeader>
          <CardTitle className="text-gray-900">Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Client Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Invoice ID</th>
                </tr>
              </thead>
              <tbody>
                {recentInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700">{invoice.clientName}</td>
                    <td className="py-3 px-4 text-gray-600">
                      {new Date(invoice.dueDate).toLocaleDateString("en-US", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-900">${invoice.total.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <Badge
                        className={
                          invoice.status === "paid" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"
                        }
                      >
                        {invoice.status === "paid" ? "Paid" : "Pending"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">Inv: {invoice.id.toUpperCase().slice(0, 8)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentInvoices.length === 0 && (
              <p className="text-center py-8 text-gray-500">No invoices yet. Create one to get started!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
