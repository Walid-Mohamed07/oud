import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, country } = await req.json();

    const usersFilePath = path.join(process.cwd(), "src", "data", "users.json");
    const usersFileContent = await fs.readFile(usersFilePath, "utf-8");
    const users = JSON.parse(usersFileContent);

    // Check if user with this email already exists
    const existingUser = users.find((user: any) => user.email === email);
    if (existingUser) {
      return NextResponse.json(
        { message: "User with this email already exists" },
        { status: 409 }
      );
    }

    // Generate a unique ID for the new user
    const newUserId = `USER-${(users.length + 1).toString().padStart(3, "0")}`;
    const now = new Date();
    const joinedDate = now.toISOString().split("T")[0]; // YYYY-MM-DD
    const lastOrder = joinedDate; // Assuming first signup is also first 'order' for simplicity in this mock

    const newUser = {
      id: newUserId,
      name,
      email,
      password,
      phone,
      country,
      totalOrders: 0,
      totalSpent: 0,
      loyaltyPoints: 0,
      tier: "Bronze", // Default tier
      joinedDate,
      lastOrder,
      role: "customer", // Default role
    };

    users.push(newUser);

    await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), "utf-8");

    return NextResponse.json(
      { message: "User registered successfully", user: newUser },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error during signup:", error);
    return NextResponse.json(
      {
        message: "An unknown error occurred.",
        error: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
