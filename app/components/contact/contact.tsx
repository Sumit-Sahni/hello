export default function ContactPage() {
  return (
 
<main className="gothic flex min-h-screen flex-col items-center justify-center bg-white px-6">

  {/* Brand Heading */}
  <h1 className="mb-8 text-center text-4xl font-light tracking-tight text-[#003566] md:text-6xl libertinus-sans-regular">
    <span className="inline-block align-center text-[1.2em] leading-none">
      C
    </span>
    LIMATHER DRINKS
  </h1>

  {/* Gold Accent */}
  <div className="mb-10 h-0.5 w-16 bg-[#C6A15B]" />

  {/* Description */}
  <p className="mb-12 max-w-md text-center text-base leading-relaxed tracking-wide text-neutral-500 md:text-lg">
    Have a question or want to work with us?
    <br />
    We'd love to hear from you.
  </p>

  {/* Join Button */}
  <a
    href="mailto:info@climather.com"
    className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#003566] bg-[#003566] px-14 py-7 text-xl font-semibold tracking-[0.12em] text-white shadow-[0_10px_35px_-10px_rgba(0,53,102,0.5)] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:text-[#003566] hover:shadow-[0_15px_45px_-10px_rgba(0,53,102,0.4)] active:scale-95 md:px-20 md:py-9 md:text-3xl"
  >
    <span className="relative z-10 flex items-center gap-3">
      JOIN WITH US
      <span className="transition-transform duration-300 group-hover:translate-x-2">
        →
      </span>
    </span>

    <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
  </a>

  {/* Email */}
  <p className="mt-12 text-sm tracking-wide text-neutral-500">
    Or email us directly at{" "}
    <a
      href="mailto:info@climather.com"
      className="font-semibold text-[#003566] underline decoration-[#C6A15B] underline-offset-4 transition-colors duration-300 hover:text-[#C6A15B]"
    >
      info@climather.com
    </a>
  </p>

</main>

  )
}