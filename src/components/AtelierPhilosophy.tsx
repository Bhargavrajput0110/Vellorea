import React from 'react';

export const AtelierPhilosophy: React.FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'Fresh Every Morning',
      subtitle: 'Market Sourced',
      description:
        'We pick our blooms fresh every morning from European flower auctions and trusted growers to ensure the highest quality petals.',
    },
    {
      num: '02',
      title: 'Long-Lasting Freshness',
      subtitle: '12-Hour Cold Hydration',
      description:
        'Every single flower rests in cool mineral water for 12 hours before we arrange it, so your bouquet stays fresh and vibrant for days.',
    },
    {
      num: '03',
      title: 'Luxury Vases & Boxes',
      subtitle: 'Handmade Italian Packaging',
      description:
        'Arranged in velvet hatboxes, ribbed ceramic vases, or wrapped in hand-torn silk ribbons that you can keep and reuse forever.',
    },
    {
      num: '04',
      title: 'Hand Delivered With Care',
      subtitle: 'Temperature Controlled',
      description:
        'Delivered directly to your door or venue in our climate-chilled vehicles, complete with a handwritten card sealed with wax.',
    },
  ];

  return (
    <section id="our-story" className="py-24 bg-[#FBF9F5] border-b border-[#151413]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Simple & Aesthetic Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#151413]/15 pb-8 mb-16 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              Our Flower Promise
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#151413] font-normal tracking-wide">
              The Art of Fresh Flowers
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="font-serif italic text-base text-[#151413]/70 leading-relaxed">
              « We believe flowers should bring joy and beauty into your home. Here is why our bouquets stay fresh longer. »
            </p>
          </div>
        </div>

        {/* 4 Clean Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.num} className="space-y-4 border-l border-[#151413]/15 pl-6 lg:pl-8">
              <span className="font-display text-3xl text-[#BFA175] font-normal block">
                {pillar.num}
              </span>
              <div>
                <h3 className="font-display text-xl text-[#151413] font-normal tracking-wide">
                  {pillar.title}
                </h3>
                <span className="text-[10px] uppercase tracking-widest text-[#7F7972] font-sans block mt-0.5">
                  {pillar.subtitle}
                </span>
              </div>
              <p className="font-serif text-sm text-[#151413]/75 font-light leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
