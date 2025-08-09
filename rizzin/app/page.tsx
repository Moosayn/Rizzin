import Image from "next/image"
import { VercelLogo } from "@/components/vercel-logo" // Using a placeholder for Vercel logo

export default function HomePage() {
  const memeCoinCA = "46bhncZfyWD42YyjxVZFrnAcQw8M2YsEZReHWh9PLcbonk"

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-start pt-[50vh] p-4 overflow-hidden">
      {/* Video Background */}
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0">
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_1198-CKBYdJUFSnLOh9pGQUoTZvLWe3vRfj.MOV" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center gap-12">
        {" "}
        {/* Increased gap from gap-4 to gap-12 */}
        <Image
          src="/rizz-tv-image.png"
          alt="RIZZ TV"
          width={200}
          height={150}
          className="object-contain animate-spin-slow"
        />
        <div className="bg-gray-700 bg-opacity-80 text-white p-6 rounded-lg shadow-lg text-center max-w-md mx-auto border border-gray-600">
          <p className="text-lg font-bold mb-2">CA:</p>
          <p className="text-sm font-mono break-all select-all">{memeCoinCA}</p>
        </div>
      </div>
      <div className="absolute bottom-4 right-4 bg-gray-800 bg-opacity-70 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1 z-10">
        Built with <VercelLogo className="w-4 h-4" />
      </div>
    </main>
  )
}
