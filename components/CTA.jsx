export default function CTA() {
  const challenges = [
    "Persistent feelings of sadness or hopelessness",
    "Trouble focusing or making decisions",
    "Difficulty maintaining relationships",
    "Feeling constantly exhausted or unmotivated",
    "A pervasive sense of being overwhelmed"
  ]

  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        
        {/* Left - Image */}
        <div className="order-2 lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80"
            alt="Person in contemplation"
            className="w-full h-full min-h-[500px] lg:min-h-[700px] object-cover"
          />
        </div>

        {/* Right - Content with Light Purple Background */}
        <div className="order-1 lg:order-2 bg-[#E8DFF5] p-12 lg:p-20 flex items-center">
          <div className="space-y-8 max-w-xl">
            <h2 className="text-4xl lg:text-5xl font-normal leading-tight text-gray-900">
              You don't have to do this all <em className="italic">alone</em>.
            </h2>
            
            <p className="text-lg text-gray-800">
              If you are facing any of these, there's hope:
            </p>
            
            <ul className="space-y-3">
              {challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-800">
                  <span className="mt-1.5">•</span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
            
            <p className="text-lg text-gray-800 pt-4">
              With empathy and guidance, we'll work together to navigate the challenges life throws your way.
            </p>
            
            <button className="group mt-6 px-8 py-4 border border-gray-900 text-gray-900 text-sm tracking-wide uppercase hover:bg-gray-900 hover:text-white transition-all duration-300 inline-flex items-center gap-3">
              Work with me
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}