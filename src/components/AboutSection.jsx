import React from 'react';
import { t } from '../i18n';

const ShieldIcon = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
    <path d="M32 4L8 16v12c0 14.5 10.3 28.1 24 32 13.7-3.9 24-17.5 24-32V16L32 4z" stroke="#00CED1" strokeWidth="2.5" fill="none" />
    <path d="M24 32l6 6 10-12" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AwardIcon = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
    <circle cx="28" cy="20" r="12" stroke="#00CED1" strokeWidth="2.5" fill="none" />
    <path d="M20 32l-4 20 12-6 12 6-4-20" stroke="#00CED1" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
    <path d="M22 20l2 4 4-8" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RocketIcon = () => (
  <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
    <path d="M32 8C22 8 14 16 14 26c0 10 8 18 18 18s18-8 18-18c0-10-8-18-18-18z" stroke="#00CED1" strokeWidth="2.5" fill="none" />
    <path d="M32 30l-6-6" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M36 34l4-4" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M24 56h16" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M28 52l-2 4" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M36 52l2 4" stroke="#00CED1" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="32" cy="26" r="4" fill="#00CED1" />
  </svg>
);

const AboutSection = ({ lang }) => {
  const features = [
    {
      icon: <ShieldIcon />,
      title: t(lang, 'about.feature1.title'),
      desc: t(lang, 'about.feature1.desc'),
      color: 'from-[#00CED1]/10'
    },
    {
      icon: <AwardIcon />,
      title: t(lang, 'about.feature2.title'),
      desc: t(lang, 'about.feature2.desc'),
      color: 'from-[#4169E1]/10'
    },
    {
      icon: <RocketIcon />,
      title: t(lang, 'about.feature3.title'),
      desc: t(lang, 'about.feature3.desc'),
      color: 'from-[#00CED1]/10'
    },
  ];

  return (
    <section id="about" className="max-w-[1440px] mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Side */}
          <div className="relative min-h-[300px] bg-gradient-to-br from-[#003366] to-[#001a33] flex items-center justify-center p-8 overflow-hidden">
            <div className="absolute inset-0 opacity-15">
              <svg className="w-full h-full" viewBox="0 0 400 400">
                <pattern id="aboutGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <circle cx="25" cy="25" r="2" fill="#00CED1" opacity="0.3" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#aboutGrid)" />
              </svg>
            </div>
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00CED1] to-[#4169E1] flex items-center justify-center mx-auto mb-4 shadow-xl shadow-[#00CED1]/30 group-hover:scale-110 transition-transform">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">SMART <span className="text-[#00CED1]">ZONE</span></h3>
              <p className="text-gray-400 text-sm max-w-xs mx-auto">{t(lang, 'about.tagline')}</p>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-[#00CED1] animate-pulse" />
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">{t(lang, 'about.since')}</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="p-6 md:p-8">
            <span className="inline-block px-3 py-1 bg-[#00CED1]/10 text-[#00CED1] text-[10px] font-semibold uppercase tracking-widest rounded-full mb-3 border border-[#00CED1]/20">
              {t(lang, 'about.badge')}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#003366] mb-4">
              {t(lang, 'about.title')}
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {t(lang, 'about.description')}
            </p>

            <div className="grid gap-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r ${feature.color} to-transparent border border-white/50 hover:shadow-md hover:border-[#00CED1]/20 transition-all duration-300 group`}
                >
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-[#003366] group-hover:text-[#00CED1] transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#003366] mb-1">{feature.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
