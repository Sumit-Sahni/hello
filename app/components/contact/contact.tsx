export default function ContactPage() {
  return (
    <main className=" gothic flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <h1 className="mb-8 text-4xl  text-neutral-900 md:text-6xl libertinus-sans-regular">
         <span className="inline-block align-center text-[1.2em] leading-none">
            C
          </span>LIMATHER  DRINKS
      </h1>

      <p className="mb-12 max-w-md text-center text-neutral-600">
        Have a question or want to work with us? We&apos;d love to hear from you.
      </p>

      <a
        href="mailto:info@climather.com"
        className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-neutral-900 px-14 py-7 text-2xl font-extrabold tracking-wide text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-105 hover:bg-neutral-800 hover:shadow-[0_15px_50px_-10px_rgba(0,0,0,0.7)] active:scale-95 md:px-20 md:py-9 md:text-4xl"
      >
        <span className="relative z-10">Join with US</span>
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </a>

      <p className="mt-10 text-sm text-neutral-500">
        Or email us directly at{" "}
        <a
          href="mailto:info@climather.com"
          className="font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
        >
          info@climather.com
        </a>
      </p>
    </main>
  )
}