import React from 'react'

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-(--background) backdrop-blur-md">
  <div className="max-w-6xl mx-auto px-6 py-16">

    {/* Top */}
    <div className="flex flex-col md:flex-row justify-between items-start gap-10">

      {/* Brand */}
      <div>
        <h2 className="text-3xl font-bold font-mono
                       bg-linear-to-r from-cyan-400 to-purple-500
                       bg-clip-text text-transparent">
          {"<Dinesh />"}
        </h2>
        <p className="text-gray-400 mt-3 max-w-sm">
          Building modern, scalable, and delightful web experiences.
        </p>
      </div>

      {/* Links */}
      <div className="flex gap-12">

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">
            Navigation
          </h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-white transition cursor-pointer">About</li>
            <li className="hover:text-white transition cursor-pointer">Skills</li>
            <li className="hover:text-white transition cursor-pointer">Projects</li>
            <li className="hover:text-white transition cursor-pointer">Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">
            Social
          </h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li>
              <a href="#" className="hover:text-cyan-400 transition">
                GitHub
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400 transition">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400 transition">
                Twitter
              </a>
            </li>
            <li>
              <a href="mailto:your@email.com" className="hover:text-cyan-400 transition">
                Email
              </a>
            </li>
          </ul>
        </div>

      </div>
    </div>

    {/* Bottom */}
    <div className="mt-12 pt-6 border-t border-white/10
                    flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} Dinesh. All rights reserved.
      </p>

      <p className="text-gray-500 text-sm">
        Designed & built with ❤️ using Next.js
      </p>
    </div>

  </div>
</footer>

  )
}

export default Footer