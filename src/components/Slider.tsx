import Slider_1_1 from "../assets/images/sliders/slider-1-1.png" ;

// Import Swiper React components
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Swiper core styles only: arrows and bullets are custom, styled with Tailwind below
import "swiper/css";

/* -------------------------------------------------------------------------- */
/* Data: edit this list. Replace `image` with your own imports, e.g.           */
/*   import ace1 from "../assets/ace-black.png"  ->  image: ace1               */
/* -------------------------------------------------------------------------- */

/** One product slide. */
type Slide = {
  /** Unique key for the slide (used as the React key) */
  id: number | string;
  /** Main product name, e.g. "Electric Ace" */
  title: string;
  /** Small superscript text next to the title, e.g. "Two" (optional) */
  title_prefix?: string;
  /** Price, top right, e.g. "€69,07" */
  price: string;
  /** Text shown right after the price, e.g. "NET/MONTH" (optional) */
  price_info?: string;
  /** Image URL (imported asset or path) */
  image: string;
  /** First bullet color, left half (any CSS color) */
  bullet_color_1: string;
  /** Second bullet color, right half. Falls back to bullet_color_1 if empty */
  bullet_color_2?: string;
};

// Temporary placeholder bike so the component renders out of the box.
// Delete this helper once you use real images.
const placeholderBike = (frame: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="200" cy="224" rx="170" ry="4" fill="#000" opacity=".08"/>
      <circle cx="90" cy="160" r="60" stroke="#2b2b2b" stroke-width="7"/>
      <circle cx="310" cy="160" r="60" stroke="#2b2b2b" stroke-width="7"/>
      <circle cx="90" cy="160" r="6" fill="#2b2b2b"/><circle cx="310" cy="160" r="6" fill="#2b2b2b"/>
      <g stroke="${frame}" stroke-width="8">
        <path d="M90 160 160 80M160 80 275 85M160 80 190 160M190 160 275 85M275 85 310 160"/>
      </g>
      <path d="M90 160 190 160" stroke="${frame}" stroke-width="8"/>
      <path d="M145 66h35M262 62h32" stroke="#2b2b2b" stroke-width="8"/>
      <path d="M160 80v-14M275 85l-8-23" stroke="#2b2b2b" stroke-width="7"/>
    </svg>`
  );

const SLIDES: Slide[] = [
  {
    id: 1,
    title: "Electric Ace",
    title_prefix: "Two",
    price: "€69,07",
    price_info: "NET/MONTH",
    image: placeholderBike("#111111"),
    bullet_color_1: "#000000",
    bullet_color_2: "#000000",
  },
  {
    id: 2,
    title: "Electric Ace",
    title_prefix: "Two",
    price: "€69,07",
    price_info: "NET/MONTH",
    image: placeholderBike("#6b6b6b"),
    bullet_color_1: "#6b6b6b",
    bullet_color_2: "#6b6b6b",
  },
  {
    id: 3,
    title: "Electric Ace",
    title_prefix: "Two",
    price: "€69,07",
    price_info: "NET/MONTH",
    image: placeholderBike("#d9d6c6"),
    bullet_color_1: "#d9d6c6",
    bullet_color_2: "#d9d6c6",
  },
  {
    id: 4,
    title: "Electric Ace",
    title_prefix: "Two",
    price: "€69,07",
    price_info: "NET/MONTH",
    image: placeholderBike("#8a6f4e"),
    bullet_color_1: "#f2e3cd",
    bullet_color_2: "#000000",
  },
];

const DELAY = 7000; // autoplay delay in ms

/*
 * Sizing note: the card is a CSS container (`@container`), and every size inside it
 * uses `cqw` (1cqw = 1% of the card width). The layout therefore scales exactly like
 * the design at any card width. To change a size, just edit the number: text-[5cqw] -> text-[4cqw].
 * The card width is set on the root element below (max-w-[480px]).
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

const SliderStatic = () => {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const multiple = SLIDES.length > 1;

  return (
    <div className="@container relative aspect-[1024/1117] w-full max-w-[480px] overflow-hidden rounded-[1.4cqw] bg-[#ebecee] text-black select-none">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        loop={multiple}
        // disableOnInteraction:false => autoplay keeps going after a click/swipe, timer restarts
        autoplay={multiple ? { delay: DELAY, disableOnInteraction: false } : false}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        className="h-full w-full"
      >
        {SLIDES.map((slide) => (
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
            {SLIDES.map((slide, i) => {
              const c1 = slide.bullet_color_1;
              const c2 = slide.bullet_color_2 || c1;
              const active = i === activeIndex;

              return (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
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

export default SliderStatic;