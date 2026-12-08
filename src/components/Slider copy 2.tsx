import Slider_1_1 from "../assets/images/sliders/slider-1-1.png" ;

// Import Swiper React components
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Swiper core styles only: arrows and bullets are custom, styled with Tailwind below
import "swiper/css";

export type Slide = {
  id: number | string;
  title: string;
  title_prefix?: string;
  price: string;
  price_info?: string;
  image: string;
  bullet_color_1: string;
  bullet_color_2?: string; // falls back to bullet_color_1
};

type SliderProps = {
  slides: Slide[];
  /** Autoplay delay in ms (default 7000) */
  delay?: number;
  /** Extra classes on the card, e.g. "max-w-[480px]" */
  className?: string;
};

/*
 * Sizing note: the card is a CSS container (`@container`), and every size inside it
 * uses `cqw` (1cqw = 1% of the card width). The layout therefore scales exactly like
 * the design at any card width. To change a size, just edit the number: text-[5cqw] -> text-[4cqw].
 */

const ChevronLeft = () => (
  <svg viewBox="0 0 24 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    <path d="M19 4 5 20l14 16" />
  </svg>
);

const ChevronRight = () => (
  <svg viewBox="0 0 24 40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full" aria-hidden="true">
    <path d="m5 4 14 16L5 36" />
  </svg>
);

const Slider = ({ slides, delay = 7000, className = "" }: SliderProps) => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const multiple = slides.length > 1;

  return (
    <div
      className={`@container relative aspect-[1024/1117] w-full overflow-hidden rounded-[1.4cqw] bg-[#ebecee] text-black select-none ${className}`}
    >
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        loop={multiple}
        // disableOnInteraction:false => autoplay keeps going after a click/swipe, timer restarts
        autoplay={multiple ? { delay, disableOnInteraction: false } : false}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        className="h-full w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id} className="!h-full">
            {/* Header */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-baseline justify-between pl-[4.8cqw] pr-[6.9cqw] pt-[6cqw]">
              <div className="flex items-start gap-[2.4cqw]">
                <h3 className="text-[5cqw] font-normal leading-none tracking-[-0.01em]">
                  {slide.title}
                </h3>
                {slide.title_prefix && (
                  <span className="mt-[0.4cqw] text-[1.7cqw] leading-none">
                    {slide.title_prefix}
                  </span>
                )}
              </div>
              <p className="text-[3.3cqw] font-light uppercase leading-none">
                {slide.price}
                {slide.price_info && ` ${slide.price_info}`}
              </p>
            </div>

            {/* Image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src={slide.image}
                alt={slide.title}
                draggable={false}
                className="h-auto max-h-[60%] w-[72%] object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {multiple && (
        <>
          {/* Arrows */}
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => swiper?.slidePrev()}
            className="absolute left-[6.8cqw] top-[48%] z-20 h-[6cqw] w-[4cqw] -translate-y-1/2 cursor-pointer p-[0.8cqw] text-black focus-visible:outline-2 focus-visible:outline-black"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => swiper?.slideNext()}
            className="absolute right-[8cqw] top-[48%] z-20 h-[6cqw] w-[4cqw] -translate-y-1/2 cursor-pointer p-[0.8cqw] text-black focus-visible:outline-2 focus-visible:outline-black"
          >
            <ChevronRight />
          </button>

          {/* Bullets: one per product, showing its two colors; active = circular border */}
          <div className="absolute inset-x-0 bottom-[6cqw] z-20 flex items-center justify-center gap-[2.2cqw]">
            {slides.map((slide, i) => {
              const c1 = slide.bullet_color_1;
              const c2 = slide.bullet_color_2 || c1;
              const active = i === activeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to ${slide.title}`}
                  aria-current={active}
                  onClick={() => swiper?.slideToLoop(i)}
                  className={`flex size-[6.5cqw] cursor-pointer items-center justify-center rounded-full border p-[0.8cqw] transition-colors focus-visible:outline-2 focus-visible:outline-black ${
                    active ? "border-black bg-white" : "border-transparent bg-transparent"
                  }`}
                >
                  <span
                    className="block size-full rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]"
                    style={{ background: `linear-gradient(90deg, ${c1} 50%, ${c2} 50%)` }}
                  />
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default Slider;