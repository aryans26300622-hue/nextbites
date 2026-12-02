// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Recipe not found 🍽️</h1>
      <p>Ye recipe exist nahi karti ya hata di gayi hai.</p>
      <Link href="/">← Back to home</Link>
    </main>
  );
}