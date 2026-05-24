import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const usersFilePath = path.join(process.cwd(), "src", "data", "users.json");
    const usersFileContent = await fs.readFile(usersFilePath, "utf-8");
    const users = JSON.parse(usersFileContent);

    // Find user by email
    const user = users.find((u: any) => u.email === email);

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Mock password check: For now, we'll accept a fixed password if the email exists.
    // In a real application, you would hash and compare passwords securely.
    if (password !== user.password) {
      // Assuming "Password123!" is the default password for mock logins
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // If authentication is successful, return a simplified user object for the client
    // and a mock token.
    const authUser = {
      name: user.name,
      email: user.email,
      token: "mock-jwt-token", // Replace with a real token in a production app
      phone: user.phone,
      country: user.country,
    };

    return NextResponse.json(
      { message: "Login successful", user: authUser },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error during login:", error);
    return NextResponse.json(
      {
        message: "An unknown error occurred.",
        error: (error as Error).message,
      },
      { status: 500 }
    );
  }
}
