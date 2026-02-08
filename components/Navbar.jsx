export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-light/95 backdrop-blur-sm z-50">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-6 flex justify-between items-center">
        <div className="text-2xl lg:text-3xl font-normal tracking-tight text-gray-900">
          Dr. Maya Reynolds
        </div>
        <div className="flex gap-10 lg:gap-12 text-base">
          <a href="#about" className="text-gray-700 hover:text-gray-900 transition-colors" align="center" >
            About
          </a>
          <a href="#contact" className="text-gray-700 hover:text-gray-900 transition-colors" align="center">
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}