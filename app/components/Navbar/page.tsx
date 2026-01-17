'use client'

const Navbar = () => {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50
                flex items-center gap-12 px-8 py-4
                rounded-full border border-white/10
                bg-black/40 backdrop-blur-md
                shadow-lg text-white font-bold">

  <h1 className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-purple-500 
                 bg-clip-text text-transparent font-mono cursor-pointer
                 transition-transform duration-300 hover:scale-105">
    {"<Dinesh />"}
  </h1>

  <div className="hidden md:block">
    <ul className="flex gap-6 text-sm font-medium text-gray-300">
      {["About", "Skills", "Projects", "Contact"].map((item) => (
        <li key={item} className="relative">
          <button
            className="transition-all duration-300 hover:text-white hover:scale-105
                       after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0
                       after:bg-linear-to-r after:from-cyan-400 after:to-purple-500
                       after:transition-all after:duration-300 hover:after:w-full"
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  </div>

  <button onClick={() => {
    document.documentElement.style.setProperty(
      "--background",
      "#FFFFFF"
    )
  }} className="p-2 rounded-full hover:bg-white/10 transition">
    🌙
  </button>

</nav>

  )
}

export default Navbar