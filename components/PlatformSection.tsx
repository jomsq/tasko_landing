import { FaApple, FaGooglePlay } from "react-icons/fa";

export default function PlatformSection() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl bg-brand px-8 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden relative">
          {/* Background circle decoration */}
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -left-12 -bottom-12 w-56 h-56 rounded-full bg-white/5"
          />

          {/* Text */}
          <div className="relative z-10 text-center md:text-left">
            <p className="text-blue-200 font-semibold uppercase tracking-widest text-sm mb-3">
              Available Everywhere
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Web &amp; Mobile,
              <br />
              Coming Soon
            </h2>
            <p className="text-blue-100 text-lg max-w-md leading-relaxed">
              Whether you&apos;re on your laptop or your phone, Tasko works seamlessly
              wherever you are in the Philippines.
            </p>
          </div>

          {/* Store badges */}
          <div className="relative z-10 flex flex-col sm:flex-row md:flex-col gap-4">
            {/* App Store placeholder */}
            <div className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors duration-200 border border-white/20 rounded-xl px-6 py-3.5 cursor-not-allowed">
              <FaApple className="w-8 h-8 text-white flex-shrink-0" size={32} />
              <div className="text-white">
                <p className="text-xs text-blue-200">Coming soon on</p>
                <p className="text-base font-bold leading-tight">App Store</p>
              </div>
            </div>

            {/* Google Play placeholder */}
            <div className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors duration-200 border border-white/20 rounded-xl px-6 py-3.5 cursor-not-allowed">
              <FaGooglePlay className="w-8 h-8 text-white flex-shrink-0" size={28} />
              <div className="text-white">
                <p className="text-xs text-blue-200">Coming soon on</p>
                <p className="text-base font-bold leading-tight">Google Play</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
