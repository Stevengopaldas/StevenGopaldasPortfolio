import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Steven Gopaldas
        </h1>
        <p className="text-xl text-gray-300">
          Portfolio Development Environment Ready
        </p>
        <div className="text-sm text-gray-500">
          ✅ Next.js 15 • React 19 • Three.js • TypeScript
        </div>
      </div>
    </main>
  );
}
