import { GlassmorphicBackground } from "@/app/components/GlassmorphicBackground";
import logo from "figma:asset/59f2e3ddff3ecbed5d94852fe5241f5ef472d1ac.png";
import { useState } from "react";
import { X } from "lucide-react";

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="size-full relative overflow-hidden">
      <GlassmorphicBackground />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <img 
          src={logo} 
          alt="Közter TV Logo" 
          className="w-[600px] max-w-full h-auto drop-shadow-2xl"
        />
      </div>
      
      {/* Glassmorphic Contact Button / Card - Always fixed */}
      <div
        className="text-white overflow-hidden"
        style={{
          background: isContactOpen ? 'rgba(0, 0, 0, 0.4)' : 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          borderRadius: '16px',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
          width: isContactOpen ? '90vw' : 'auto',
          maxWidth: isContactOpen ? '600px' : 'none',
          minWidth: isContactOpen ? 'auto' : '200px',
          height: isContactOpen ? '70vh' : 'auto',
          maxHeight: isContactOpen ? '500px' : 'none',
          minHeight: isContactOpen ? 'auto' : '56px',
          padding: isContactOpen ? '2rem' : '1rem 2rem',
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: isContactOpen ? 'translate(-50%, -50%)' : 'translate(-50%, calc(-50% + 200px))',
          transition: 'all 1s cubic-bezier(0.4, 0, 0.2, 1)',
          zIndex: 20
        }}
      >
        {!isContactOpen ? (
          <button
            className="text-lg font-medium w-full"
            onClick={() => setIsContactOpen(true)}
            style={{
              transition: 'transform 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (!isContactOpen) e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              if (!isContactOpen) e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Kapcsolat
          </button>
        ) : (
          <div className="h-full flex flex-col">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 p-2 rounded-full transition-all duration-200 hover:bg-white/20"
              onClick={() => setIsContactOpen(false)}
            >
              <X size={24} />
            </button>
            
            {/* Contact content */}
            <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
              <div className="space-y-3 text-xl sm:text-3xl max-w-full">
                <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-4 text-left break-words">
                  <span className="font-semibold">Email:</span>
                  <span className="break-all">koztertv@koztertv.hu</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-x-4 text-left break-words">
                  <span className="font-semibold">Telefon:</span>
                  <span>+36 30 523 5976</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}