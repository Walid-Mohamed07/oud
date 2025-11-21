// This file acts as the Service Layer.
// Currently it imports JSON directly, but later you will replace these functions
// to fetch from your Laravel API endpoints.

import productsData from "@/data/products.json"
import analyticsData from "@/data/analytics.json"
import recentOrdersData from "@/data/recent-orders.json"
import ordersData from "@/data/orders.json"
import customersData from "@/data/customers.json"
import inventoryData from "@/data/inventory.json"
import discountsData from "@/data/discounts.json"
import loyaltyData from "@/data/loyalty.json"
import reportsData from "@/data/reports.json"
import settingsData from "@/data/settings.json"

export type Product = (typeof productsData)[0]
export type Order = (typeof recentOrdersData)[0]
export type Analytics = typeof analyticsData
export type OrderDetails = (typeof ordersData)[0]
export type Customer = (typeof customersData)[0]
export type Inventory = (typeof inventoryData)[0]
export type Discount = (typeof discountsData)[0]
export type LoyaltyData = typeof loyaltyData
export type ReportsData = typeof reportsData
export type SettingsData = typeof settingsData

// Simulate async API calls
export async function getAnalytics(): Promise<Analytics> {
  return Promise.resolve(analyticsData)
}

export async function getProducts(): Promise<Product[]> {
  return Promise.resolve(productsData)
}

export async function getRecentOrders(): Promise<Order[]> {
  return Promise.resolve(recentOrdersData)
}

export async function getOrders(): Promise<OrderDetails[]> {
  return Promise.resolve(ordersData)
}

export async function getCustomers(): Promise<Customer[]> {
  return Promise.resolve(customersData)
}

export async function getInventory(): Promise<Inventory[]> {
  return Promise.resolve(inventoryData)
}

export async function getDiscounts(): Promise<Discount[]> {
  return Promise.resolve(discountsData)
}

export async function getLoyaltyData(): Promise<LoyaltyData> {
  return Promise.resolve(loyaltyData)
}

export async function getReportsData(): Promise<ReportsData> {
  return Promise.resolve(reportsData)
}

export async function getSettings(): Promise<SettingsData> {
  return Promise.resolve(settingsData)
}
