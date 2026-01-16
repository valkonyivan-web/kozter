import React from 'react';

export function GlassmorphicBackground() {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    // Detect if device is mobile
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    checkMobile();

    // Mouse movement for desktop
    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile) {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        setMousePosition({ x, y });
      }
    };

    // Device orientation for mobile
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (isMobile && e.beta !== null && e.gamma !== null) {
        // beta: front-to-back tilt (-180 to 180)
        // gamma: left-to-right tilt (-90 to 90)
        const x = Math.max(-1, Math.min(1, e.gamma / 45)); // normalize to -1 to 1
        const y = Math.max(-1, Math.min(1, e.beta / 90)); // normalize to -1 to 1
        setMousePosition({ x, y });
      }
    };

    // Request permission for iOS 13+
    const requestPermission = async () => {
      if (isMobile && typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        try {
          const permission = await (DeviceOrientationEvent as any).requestPermission();
          if (permission === 'granted') {
            window.addEventListener('deviceorientation', handleOrientation);
          }
        } catch (error) {
          console.log('Device orientation permission denied');
        }
      } else if (isMobile) {
        window.addEventListener('deviceorientation', handleOrientation);
      }
    };

    if (isMobile) {
      requestPermission();
    } else {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [isMobile]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-950">
      {/* Abstract gradient shapes in the background */}
      <div className="absolute inset-0">
        {/* Animated blob 1 - Dark Blue */}
        <div 
          className="absolute w-[500px] h-[500px]"
          style={{
            top: '5%',
            left: '10%',
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <div
            className="w-full h-full rounded-full opacity-90 blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(30, 58, 138, 1) 0%, rgba(29, 78, 216, 1) 40%, rgba(37, 99, 235, 0.4) 70%)',
              animation: 'blob 15s infinite ease-in-out'
            }}
          />
        </div>
        
        {/* Animated blob 2 - Vibrant Blue */}
        <div 
          className="absolute w-[550px] h-[550px]"
          style={{
            top: '30%',
            right: '5%',
            transform: `translate(${mousePosition.x * -30}px, ${mousePosition.y * 30}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <div
            className="w-full h-full rounded-full opacity-90 blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 1) 0%, rgba(37, 99, 235, 1) 40%, rgba(29, 78, 216, 0.4) 70%)',
              animation: 'blob 18s infinite ease-in-out 2s'
            }}
          />
        </div>
        
        {/* Animated blob 3 - Vibrant Cyan/Teal */}
        <div 
          className="absolute w-[450px] h-[450px]"
          style={{
            bottom: '10%',
            left: '35%',
            transform: `translate(${mousePosition.x * 25}px, ${mousePosition.y * -25}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <div
            className="w-full h-full rounded-full opacity-90 blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(6, 182, 212, 1) 0%, rgba(20, 184, 166, 1) 40%, rgba(14, 165, 233, 0.4) 70%)',
              animation: 'blob 20s infinite ease-in-out 4s'
            }}
          />
        </div>
        
        {/* Additional accent blob - Purple */}
        <div 
          className="absolute w-[400px] h-[400px]"
          style={{
            top: '50%',
            left: '5%',
            transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <div
            className="w-full h-full rounded-full opacity-85 blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(168, 85, 247, 1) 0%, rgba(139, 92, 246, 1) 40%, rgba(124, 58, 237, 0.4) 70%)',
              animation: 'blob 17s infinite ease-in-out 6s'
            }}
          />
        </div>
        
        {/* Additional accent blob - Navy Blue */}
        <div 
          className="absolute w-[480px] h-[480px]"
          style={{
            top: '15%',
            right: '30%',
            transform: `translate(${mousePosition.x * 35}px, ${mousePosition.y * -30}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <div
            className="w-full h-full rounded-full opacity-85 blur-xl"
            style={{
              background: 'radial-gradient(circle, rgba(30, 64, 175, 1) 0%, rgba(29, 78, 216, 1) 40%, rgba(37, 99, 235, 0.4) 70%)',
              animation: 'blob 16s infinite ease-in-out 3s'
            }}
          />
        </div>
      </div>
      
      {/* iOS-style Glassmorphic overlay layer - more subtle */}
      <div 
        className="absolute inset-0"
        style={{
          backdropFilter: 'blur(80px) saturate(200%)',
          WebkitBackdropFilter: 'blur(80px) saturate(200%)',
          background: 'rgba(255, 255, 255, 0.06)'
        }}
      />
      
      {/* Subtle frosted glass effect */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.02) 100%)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)'
        }}
      />
      
      {/* Noise/Grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          mixBlendMode: 'overlay'
        }}
      />
      
      {/* Additional fine grain */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter2'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter2)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          mixBlendMode: 'soft-light'
        }}
      />
      
      {/* CSS Animation */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1) rotate(0deg);
          }
          25% {
            transform: translate(40px, -60px) scale(1.15) rotate(90deg);
          }
          50% {
            transform: translate(-30px, 50px) scale(0.85) rotate(180deg);
          }
          75% {
            transform: translate(60px, 30px) scale(1.08) rotate(270deg);
          }
        }
      `}</style>
    </div>
  );
}