import { useEffect, useState } from 'react'

const Background = () => {
  const [heartParticles, setHeartParticles] = useState([])

  useEffect(() => {
    // Generate romantic heart particles
    const particleArray = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 3 + 4,
      duration: Math.random() * 8 + 12,
      delay: Math.random() * 8
    }))
    setHeartParticles(particleArray)
  }, [])

  return (
    <>
      {/* Soft gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-black z-0" />
      
      {/* Gentle red/pink accent overlay */}
      <div className="fixed inset-0 bg-gradient-radial from-pink-900/20 via-transparent to-transparent z-0" />
      
      {/* Subtle animated grid */}
      <div className="fixed inset-0 z-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 182, 193, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 182, 193, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Floating heart particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {heartParticles.map(particle => (
          <div
            key={particle.id}
            className="particle absolute"
            style={{
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      {/* Soft romantic spotlight */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-pink-500/10 rounded-full blur-[120px]" />
      </div>
    </>
  )
}

export default Background
