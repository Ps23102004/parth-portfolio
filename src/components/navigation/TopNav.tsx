import { useState, useEffect } from 'react';
import { StatusBeacon } from './StatusBeacon';
import { Menu, X, FileText, Terminal, Volume2, VolumeX } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { PARTH_PROFILE } from '../../data/parthProfile';
import { soundEngine } from '../../hooks/useAudioHaptics';

export function TopNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const muted = soundEngine.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundEngine.click(1200);
    }
  };

  const navLinks = [
    { label: 'Work', href: '#projects' },
    { label: 'Simulators', href: '#simulators' },
    { label: 'Field Notes', href: '#failures' },
    { label: 'Practice & Benchmarks', href: '#experience' },
    { label: 'Skills', href: '#skills' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[var(--duration-normal)] ${
        isScrolled
          ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E7E1D8] py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand identity */}
        <a
          href="#"
          onMouseEnter={() => soundEngine.tick(1000)}
          className="flex items-center gap-3 group"
        >
          <div className="w-8 h-8 rounded-xl bg-[#1C1917] text-white flex items-center justify-center group-hover:bg-[#FF5722] transition-colors shadow-sm">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <span className="text-sm font-bold font-mono tracking-wider text-[#1C1917] group-hover:text-[#FF5722] transition-colors">
              PARTH SINGH
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono text-[#78716C] ml-2">
              B.S. CS '27
            </span>
          </div>
        </a>

        {/* Center navigation links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => soundEngine.tick(800)}
              className="text-xs font-mono font-semibold text-[#78716C] hover:text-[#1C1917] transition-colors uppercase tracking-wider relative py-1 group"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5722] group-hover:w-full transition-all duration-200" />
            </a>
          ))}
        </nav>

        {/* Status beacon & actions */}
        <div className="hidden sm:flex items-center gap-4">
          <StatusBeacon />

          {/* Sound Synthesizer Toggle */}
          <button
            onClick={toggleSound}
            aria-label={isMuted ? 'Unmute Audio Haptics' : 'Mute Audio Haptics'}
            className={`p-2 rounded-full border font-mono text-xs flex items-center gap-1.5 transition-all ${
              !isMuted
                ? 'bg-[#FFF1EC] text-[#FF5722] border-[#FF5722]/30'
                : 'bg-white text-[#78716C] border-[#E7E1D8] hover:text-[#1C1917]'
            }`}
            title={isMuted ? 'Sound Muted' : 'Tactile Web Audio On'}
          >
            {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="text-[10px] hidden md:inline font-bold">{!isMuted ? 'SFX ON' : 'MUTED'}</span>
          </button>

          <div className="h-4 w-px bg-[#E7E1D8]" />

          <div className="flex items-center gap-2">
            <a
              href={PARTH_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.tick(850)}
              aria-label="GitHub Profile"
              className="p-2 rounded-xl bg-white border border-[#E7E1D8] text-[#78716C] hover:text-[#1C1917] hover:border-[#1C1917]/30 transition-colors shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PARTH_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => soundEngine.tick(900)}
              aria-label="LinkedIn Profile"
              className="p-2 rounded-xl bg-white border border-[#E7E1D8] text-[#78716C] hover:text-[#1C1917] hover:border-[#1C1917]/30 transition-colors shadow-sm"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="#resume"
              onMouseEnter={() => soundEngine.tick(950)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF5722] text-white text-xs font-mono font-bold hover:bg-[#F4511E] hover:scale-105 transition-all shadow-[0_2px_10px_rgba(255,87,34,0.3)]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>RESUME</span>
            </a>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white border border-[#E7E1D8] text-[#1C1917]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF8F5] border-b border-[#E7E1D8] px-6 py-5 space-y-4 shadow-xl">
          <div className="pb-3 border-b border-[#E7E1D8] flex items-center justify-between">
            <StatusBeacon />
            <button
              onClick={toggleSound}
              className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#FF5722]"
            >
              {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{!isMuted ? 'SOUND ON' : 'MUTED'}</span>
            </button>
          </div>
          <div className="flex flex-col space-y-3 font-mono text-xs">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#78716C] hover:text-[#1C1917] font-semibold py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default TopNav;
