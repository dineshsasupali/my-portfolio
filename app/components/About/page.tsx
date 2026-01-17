import React from 'react'
import { Skiper48 } from '../CardUi/page'

const About = () => {
  return (
    <section
  id="about"
  className="relative py-24 px-6 flex items-center justify-center bg-(--background)"
>
  <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

    {/* LEFT CONTENT */}
    <div className="space-y-6">
      <h3 className="text-sm uppercase tracking-widest text-cyan-400">
        About Me
      </h3>

      <h2 className="text-3xl md:text-4xl font-bold text-white">
        Crafting digital experiences with code & creativity
      </h2>

      <p className="text-gray-400 leading-relaxed max-w-lg">
        I’m a Full Stack Developer who enjoys building scalable,
        performance-focused web applications. I love turning complex
        problems into simple, elegant solutions using modern technologies.
      </p>

      <p className="text-gray-400 leading-relaxed max-w-lg">
        My focus is on clean architecture, smooth user experiences,
        and writing code that’s easy to maintain and scale.
      </p>
    </div>

    {/* RIGHT STATS */}
    <div className="w-ful h-full">

      

      <Skiper48 />

    </div>
  </div>
</section>

  )
}

export default About