import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Image
          src="/images/tasko_logo.png"
          alt="Tasko"
          width={120}
          height={40}
          className="object-contain"
          priority
        />

        {/* CTA */}
        <a
          href="#early-access"
          className="px-4 py-2 rounded-lg bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors duration-200"
        >
          Get Early Access
        </a>
      </div>
    </nav>
  );
}
