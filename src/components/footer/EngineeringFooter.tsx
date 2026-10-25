import { PARTH_PROFILE } from '../../data/parthProfile';
import { Mail, Terminal, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { MagneticButton } from '../common/MagneticButton';
import { soundEngine } from '../../hooks/useAudioHaptics';

export function EngineeringFooter() {
  const scrollToTop = () => {
    soundEngine.click(1500);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="resume" className="border-t border-[#E7E1D8] bg-[#FAF8F5] py-20 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Top Footer: Contact & Conversation */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-[#E7E1D8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#1C1917]">
              <Terminal className="w-5 h-5 text-[#FF5722]" />
              <span className="text-xl font-serif font-bold tracking-tight">{PARTH_PROFILE.name}</span>
            </div>
            <p className="text-sm font-sans text-[#78716C] max-w-md leading-relaxed">
              Open to Summer 2027 Systems Programming, Machine Learning, and Evaluation Engineering internships.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-[#78716C]">
              <span>Indianapolis, IN</span>
              <span>·</span>
              <a href={`mailto:${PARTH_PROFILE.email}`} className="text-[#FF5722] font-bold hover:underline">
                {PARTH_PROFILE.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              variant="secondary"
              asLink
              href={PARTH_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2.5"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GITHUB</span>
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              asLink
              href={PARTH_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2.5"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LINKEDIN</span>
            </MagneticButton>

            <MagneticButton
              variant="orange"
              asLink
              href={`mailto:${PARTH_PROFILE.email}`}
              className="!px-5 !py-2.5"
            >
              <Mail className="w-4 h-4" />
              <span>START CONVERSATION</span>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Footer: Verification & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#78716C]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span>EDITORIAL PORTFOLIO · VIBE CODED WITH CRAFT · LOCAL-FIRST</span>
          </div>

          <div className="flex items-center gap-6">
            <span>© 2026 {PARTH_PROFILE.name}</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#1C1917] font-bold hover:text-[#FF5722] transition-colors"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default EngineeringFooter;
