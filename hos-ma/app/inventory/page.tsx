"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, Package, TrendingDown, CheckCircle2, X } from "lucide-react"

interface InventoryItem {
  id: number
  name: string
  category: string
  quantity: number
  minStock: number
  price: number
  status: "In Stock" | "Low Stock" | "Out of Stock"
}

const inventoryData: InventoryItem[] = [
  {
    id: 1,
    name: "Surgical Masks",
    category: "PPE",
    quantity: 2500,
    minStock: 1000,
    price: 0.5,
    status: "In Stock",
  },
  {
    id: 2,
    name: "Gloves (Box)",
    category: "PPE",
    quantity: 120,
    minStock: 200,
    price: 15.0,
    status: "Low Stock",
  },
  {
    id: 3,
    name: "IV Bags",
    category: "Medical Supplies",
    quantity: 850,
    minStock: 500,
    price: 12.5,
    status: "In Stock",
  },
  {
    id: 4,
    name: "Bandages",
    category: "Medical Supplies",
    quantity: 0,
    minStock: 1000,
    price: 2.0,
    status: "Out of Stock",
  },
  {
    id: 5,
    name: "Oxygen Tanks",
    category: "Equipment",
    quantity: 45,
    minStock: 20,
    price: 150.0,
    status: "In Stock",
  },
]

export default function InventoryPage() {
  const [filterCategory, setFilterCategory] = useState("all")
  const [inventory, setInventory] = useState(inventoryData)
  const [showFormModal, setShowFormModal] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    minStock: "",
    price: "",
  })
  const userRole = localStorage.getItem("userRole") || "admin"

  const filteredItems =
    filterCategory === "all" ? inventory : inventory.filter((item) => item.category === filterCategory)

  const categories = ["all", ...new Set(inventory.map((item) => item.category))]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-green-100 text-green-700"
      case "Low Stock":
        return "bg-yellow-100 text-yellow-700"
      case "Out of Stock":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const stats = [
    {
      label: "Total Items",
      value: inventory.reduce((sum, item) => sum + item.quantity, 0),
      icon: Package,
      color: "bg-blue-100 text-blue-700",
    },
    {
      label: "Low Stock",
      value: inventory.filter((item) => item.status === "Low Stock").length,
      icon: TrendingDown,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      label: "Out of Stock",
      value: inventory.filter((item) => item.status === "Out of Stock").length,
      icon: AlertCircle,
      color: "bg-red-100 text-red-700",
    },
    {
      label: "Total Value",
      value: "$" + Math.round(inventory.reduce((sum, item) => sum + item.quantity * item.price, 0)),
      icon: CheckCircle2,
      color: "bg-green-100 text-green-700",
    },
  ]

  const handleAddItem = () => {
    setFormData({ name: "", category: "", quantity: "", minStock: "", price: "" })
    setShowFormModal(true)
  }

  const handleSaveItem = () => {
    const quantity = Number.parseInt(formData.quantity)
    const minStock = Number.parseInt(formData.minStock)
    let status: "In Stock" | "Low Stock" | "Out of Stock" = "In Stock"
    if (quantity === 0) status = "Out of Stock"
    else if (quantity < minStock) status = "Low Stock"

    const newItem: InventoryItem = {
      id: inventory.length + 1,
      name: formData.name,
      category: formData.category,
      quantity: quantity,
      minStock: minStock,
      price: Number.parseFloat(formData.price),
      status: status,
    }
    setInventory([...inventory, newItem])
    setShowFormModal(false)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role={userRole} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar role={userRole} />
        <main className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Medical Inventory</h1>
                <p className="text-muted-foreground">Manage medical supplies and equipment</p>
              </div>
              <Button className="bg-primary text-primary-foreground" onClick={handleAddItem}>
                <Package className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="border-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold mt-2 text-foreground">{stat.value}</p>
                      </div>
                      <div className={`p-3 rounded-full ${stat.color}`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Filters */}
            <Card className="border-border">
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={filterCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterCategory(category)}
                      className={filterCategory === category ? "bg-primary text-primary-foreground" : ""}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Inventory Table */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle>Inventory Items</CardTitle>
                <CardDescription>Total items: {filteredItems.length}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Item Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Quantity</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Min Stock</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Unit Price</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Total Value</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredItems.map((item) => (
                        <tr key={item.id} className="border-b border-border hover:bg-muted/50 transition">
                          <td className="py-4 px-4 font-medium text-foreground">{item.name}</td>
                          <td className="py-4 px-4 text-muted-foreground">{item.category}</td>
                          <td className="py-4 px-4 text-muted-foreground">{item.quantity}</td>
                          <td className="py-4 px-4 text-muted-foreground">{item.minStock}</td>
                          <td className="py-4 px-4 text-muted-foreground">${item.price.toFixed(2)}</td>
                          <td className="py-4 px-4 font-medium text-foreground">
                            ${(item.quantity * item.price).toFixed(2)}
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Add Item Modal */}
            {showFormModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <Card className="w-full max-w-md border-border">
                  <CardHeader className="border-b border-border">
                    <div className="flex items-center justify-between">
                      <CardTitle>Add New Inventory Item</CardTitle>
                      <Button variant="ghost" size="icon" onClick={() => setShowFormModal(false)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Item Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Surgical Masks"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Input
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        placeholder="PPE"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                        placeholder="2500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="minStock">Minimum Stock</Label>
                      <Input
                        id="minStock"
                        type="number"
                        value={formData.minStock}
                        onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                        placeholder="1000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Unit Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        placeholder="0.50"
                      />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button className="flex-1" onClick={handleSaveItem}>
                        Add Item
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => setShowFormModal(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
