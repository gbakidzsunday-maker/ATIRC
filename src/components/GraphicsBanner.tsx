import React from 'react';

export const GraphicsBanner: React.FC = () => {
  return (
    <section
      aria-label="Graphics Banner"
      className="w-full px-4 sm:px-6 md:px-10 py-6 sm:py-10 lg:py-0"
    >
      <div className="mx-auto w-full max-w-[1280px] h-[220px] sm:h-[380px] lg:h-[551px] bg-white flex items-center justify-center px-4">
        <p className="font-display font-bold text-[24px] sm:text-[34px] lg:text-[40px] leading-[1.3] lg:leading-[54px] text-charcoal text-center">
          Graphics Banner
        </p>
      </div>
    </section>
  );
};
