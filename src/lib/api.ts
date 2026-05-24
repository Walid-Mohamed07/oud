// This file acts as the Service Layer.
// Currently it imports JSON directly, but later you will replace these functions
// to fetch from your Laravel API endpoints.

import productsData from "@/data/products.json"
import analyticsData from "@/data/analytics.json"
import recentOrdersData from "@/data/recent-orders.json"
import ordersData from "@/data/orders.json"
import usersData from "@/data/users.json"
import inventoryData from "@/data/inventory.json"
import discountsData from "@/data/discounts.json"
import loyaltyData from "@/data/loyalty.json"
import reportsData from "@/data/reports.json"
import settingsData from "@/data/settings.json"

export type Product = (typeof productsData)[0]
export type Order = (typeof recentOrdersData)[0]
export type Analytics = typeof analyticsData
export type OrderDetails = (typeof ordersData)[0]
export type User = (typeof usersData)[0]
export type Inventory = (typeof inventoryData)[0]
export type Discount = (typeof discountsData)[0]
export type LoyaltyData = typeof loyaltyData
export type ReportsData = typeof reportsData
export type SettingsData = typeof settingsData

interface AuthUser {
  name?: string;
  email: string;
  token: string;
  phone?: string;
  country?: string;
}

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

export async function getUsers(): Promise<User[]> {
  return Promise.resolve(usersData)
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

// Mock Authentication API calls
export async function loginApi(email: string, password: string): Promise<AuthUser> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to login');
  }

  return {
    email: data.user.email,
    name: data.user.name,
    token: data.user.token,
    phone: data.user.phone,
    country: data.user.country,
  };
}

export async function signupApi(name: string, email: string, password: string, phone: string, country: string): Promise<AuthUser> {
  const response = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password, phone, country }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Failed to sign up');
  }

  // Assuming the API returns the user object upon successful registration
  return {
    email: data.user.email,
    name: data.user.name,
    token: "mock-jwt-token", // Still using mock token for now
    phone: data.user.phone,
    country: data.user.country,
  };
}

export async function socialLoginApi(provider: "google" | "facebook"): Promise<AuthUser> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ email: `user@${provider}.com`, name: `${provider} User`, token: "mock-social-jwt-token" });
    }, 1000);
  });
}
