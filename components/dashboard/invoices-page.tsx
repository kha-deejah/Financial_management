"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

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

interface InvoicesPageProps {
  invoices: Invoice[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onUpdateStatus: (id: string, status: "paid" | "unpaid") => void
  onCreateNew: () => void
}

export function InvoicesPage({ invoices, onEdit, onDelete, onUpdateStatus, onCreateNew }: InvoicesPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "paid" | "unpaid">("all")

  const filteredInvoices = filterStatus === "all" ? invoices : invoices.filter((inv) => inv.status === filterStatus)

  const searchedInvoices = filteredInvoices.filter(
    (inv) =>
      (inv.clientName?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (inv.clientEmail?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (inv.id?.toLowerCase() || "").includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        {/* Search Box */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <svg
              className="absolute left-3 top-3 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <Input
              type="text"
              placeholder="Search invoices"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white border-gray-300 text-gray-900 placeholder-gray-500 pl-9"
            />
          </div>
        </div>

        {/* Create Invoice Button */}
        <Button
          onClick={onCreateNew}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 whitespace-nowrap"
        >
          Create Invoice
        </Button>

        {/* Filters */}
        <div className="flex gap-2">
          {(["all", "paid", "unpaid"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filterStatus === status ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {status === "all" ? "All" : status === "paid" ? "Paid" : "Unpaid"}
            </button>
          ))}
        </div>
      </div>

      {/* Invoices Table */}
      <Card className="bg-white border-gray-200">
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name/Client</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Orders/Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {searchedInvoices.map((invoice) => (
                  <tr key={invoice.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700 font-medium">{invoice.clientName}</td>
                    <td className="py-3 px-4 text-gray-600">
                      {new Date(invoice.dueDate).toLocaleDateString("en-US", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3 px-4 text-gray-600">20</td>
                    <td className="py-3 px-4 font-semibold text-gray-900">${invoice.total.toFixed(2)}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => onUpdateStatus(invoice.id, invoice.status === "paid" ? "unpaid" : "paid")}
                        className="w-fit"
                      >
                        <Badge
                          className={`cursor-pointer ${
                            invoice.status === "paid"
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                          }`}
                        >
                          {invoice.status === "paid" ? "Paid" : "Pending"}
                        </Badge>
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => onEdit(invoice.id)}
                          className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => onDelete(invoice.id)}
                          className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {searchedInvoices.length === 0 && <p className="text-center py-8 text-gray-500">No invoices found.</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
