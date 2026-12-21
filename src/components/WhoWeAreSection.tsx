import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { EyebrowChip } from './EyebrowChip';
import { BauhausLines } from './VisualPatterns';
import { IMPACT_STATS } from '../data/content';

interface WhoWeAreSectionProps {
  onLearnAboutUs: () => void;
}

export const WhoWeAreSection: React.FC<WhoWeAreSectionProps> = ({
  onLearnAboutUs,
}) => {
  return (
    <section
      id="who-we-are"
      className="relative w-full bg-deep-red text-white overflow-hidden -mt-[120px] pt-[120px] flex flex-col justify-between lg:min-h-[1061px]"
    >
      {/* Background texture at 80% opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(85% 65% at 20% 25%, #aa171e 0%, #801719 48%, #4b090b 100%)',
        }}
      />

      {/* Bauhaus-style line graphic */}
      <BauhausLines
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        stroke="#FFFFFF"
      />

      {/* Dark overlay #2802024F */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: '#2802024F' }}
      />

      {/* Centered content */}
      <div className="relative z-10 flex-1 w-full max-w-[1280px] mx-auto px-5 md:px-10 py-24 lg:py-[140px] flex flex-col items-center justify-center text-center">
        <EyebrowChip surface="white" className="mb-10">
          WHO WE ARE
        </EyebrowChip>

        <p className="max-w-[976px] font-sans font-medium text-[26px] sm:text-[32px] lg:text-[40px] leading-[1.35] lg:leading-[54px] tracking-[-0.4px] text-white mb-12">
          <strong className="font-bold">ATIRC</strong> is a centre for learning, research
          and innovation. We equip people with skills, support emerging ideas and help
          turn knowledge into practical solutions through{' '}
          <span className="text-highlight-pink">
            learning, incubation, research and consultancy.
          </span>
        </p>

        <Button
          variant="gradient"
          size="default"
          onClick={onLearnAboutUs}
          className="font-extrabold text-[16px] px-6 py-4"
        >
          <span>Learn About Us</span>
          <ArrowRight className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
        </Button>
      </div>

      {/* Impact numbers strip on #300505 */}
      <div className="relative z-10 w-full bg-deep-red-900 py-[52px]">
        <div className="w-full max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 text-center">
            {IMPACT_STATS.map((stat, idx) => (
              <div
                key={`${stat.label}-${idx}`}
                className="flex flex-col items-center justify-center"
              >
                <span className="font-display font-bold text-[36px] sm:text-[44px] lg:text-[48px] leading-[55px] tracking-[-1.44px] text-white tabular-nums">
                  {stat.number}
                </span>
                <span className="mt-2 font-noto-sans font-normal text-[15px] sm:text-[17px] lg:text-[18px] leading-[26px] text-stat-label">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
