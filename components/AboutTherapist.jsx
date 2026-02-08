export default function AboutTherapist() {
  return (
    <section className="py-20 lg:py-32 bg-light">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left - Text */}
        <div className="space-y-6">
          <h2 className="text-4xl lg:text-6xl font-normal leading-tight text-white">
            Hi, I'm Dr. Maya.
          </h2>
          <p className="text-lg text-white-700 leading-relaxed">
            I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
          </p>
          <button className="group mt-8 px-8 py-4 border border-white-900 text-white-900 text-sm tracking-wide uppercase hover:bg-white-900 hover:text-white transition-all duration-300 inline-flex items-center gap-3">
            Let's chat
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        {/* Right - Circular Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[500px]">
            <div className="absolute inset-0 bg-primary/10 rounded-t-full"></div>
            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80"
              alt="Flowers"
              className="rounded-t-full w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}