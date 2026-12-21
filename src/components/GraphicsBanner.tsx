import React from 'react';

export const GraphicsBanner: React.FC = () => {
  return (
    <section
      aria-label="Graphics Banner"
      className="w-full px-5 md:px-10 py-10 lg:py-0"
    >
      <div className="mx-auto w-full max-w-[1280px] h-[360px] sm:h-[460px] lg:h-[551px] bg-white flex items-center justify-center">
        <p className="font-display font-bold text-[30px] sm:text-[36px] lg:text-[40px] leading-[54px] text-charcoal text-center">
          Graphics Banner
        </p>
      </div>
    </section>
  );
};
