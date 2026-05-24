import Link from "next/link";

export default async function OudMainPage() {
  return (
    <div className="flex justify-center items-center h-screen">
      <h1 className="text-4xl font-bold text-center">Oud</h1>
      <Link
        href="/login"
        className="absolute top-4 right-4 text-blue-500 hover:underline"
      >
        Login
      </Link>
    </div>
  );
}
