"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Review {
  name: string;
  avatarLetter: string;
  date: string;
  review: string;
  stars: number;
}

const reviewsList: Review[] = [
  {
    name: "Armen Vardanyan",
    avatarLetter: "A",
    date: "a week ago",
    review: "Best restaurant in Yerevan! The terrace is absolutely gorgeous, filled with green plants and cozy lighting. The Trout in Lavash is a masterpiece and their premium wine pairing is outstanding. Five stars!",
    stars: 5,
  },
  {
    name: "Elena Rostova",
    avatarLetter: "E",
    date: "2 weeks ago",
    review: "Incredibly warm and elegant atmosphere. Located just steps away from Republic Square, it was the perfect dinner spot. The Fig and Goat Cheese salad was fresh, and the chocolate lava cake was delicious.",
    stars: 5,
  },
  {
    name: "David Miller",
    avatarLetter: "D",
    date: "3 weeks ago",
    review: "A wonderful culinary fusion. We loved the beef dolma and the traditional Gata. The staff demonstrated warm Armenian hospitality and the cocktails were superb. Highly recommend to anyone visiting Yerevan.",
    stars: 5,
  },
  {
    name: "Ani Grigoryan",
    avatarLetter: "A",
    date: "1 month ago",
    review: "Beautiful, cozy terrace and perfect family dinner! The atmosphere is refined, and the kids loved the pizza. This has officially become our favorite weekend spot in the center of Yerevan.",
    stars: 5,
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const header = containerRef.current.querySelector(".section-header");
    const slider = containerRef.current.querySelector(".slider-container");

    if (header) {
      gsap.fromTo(
        header,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: header,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    if (slider) {
      gsap.fromTo(
        slider,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: slider,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="py-24 md:py-32 bg-cream/20 border-b border-cream/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="section-header text-center max-w-2xl mx-auto mb-16">
          <span className="text-olive text-xs md:text-sm font-semibold tracking-[0.3em] uppercase block mb-3">
            Guest Experiences
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-bold mb-6">
            Google Reviews
          </h2>
          <p className="font-sans text-charcoal/70 font-light leading-relaxed">
            What our valued guests say about their dining experience, warm hospitality, and memorable moments at Masoor.
          </p>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className="slider-container max-w-4xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="pb-16"
          >
            {reviewsList.map((review, idx) => (
              <SwiperSlide key={idx} className="h-full">
                <div className="bg-warm-white p-8 rounded-2xl border border-cream shadow-md h-full flex flex-col justify-between space-y-6">
                  
                  {/* Review Stars & G Logo */}
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-1">
                      {Array.from({ length: review.stars }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-5 h-5 fill-walnut text-walnut" />
                      ))}
                    </div>
                    {/* Google G logo outline */}
                    <div className="flex items-center space-x-1.5 text-xs text-charcoal/50 font-sans">
                      <span className="font-bold text-walnut">G</span>
                      <span>Review</span>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="font-sans text-sm md:text-base text-charcoal/80 italic font-light leading-relaxed flex-grow">
                    &ldquo;{review.review}&rdquo;
                  </p>

                  {/* Profile Header */}
                  <div className="flex items-center space-x-4 border-t border-cream/50 pt-4">
                    {/* Monogram Avatar */}
                    <div className="w-12 h-12 rounded-full bg-walnut text-warm-white flex items-center justify-center font-serif text-lg font-bold shadow-inner">
                      {review.avatarLetter}
                    </div>
                    <div>
                      <h4 className="font-serif text-base text-charcoal font-bold">
                        {review.name}
                      </h4>
                      <span className="font-sans text-xs text-charcoal/50">
                        {review.date}
                      </span>
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Dynamic Swiper pagination styles override */}
        <style jsx global>{`
          .swiper-pagination-bullet {
            background: #8B5A3C !important;
            opacity: 0.3;
          }
          .swiper-pagination-bullet-active {
            opacity: 1;
            width: 20px !important;
            border-radius: 4px !important;
            transition: all 0.3s ease;
          }
        `}</style>

      </div>
    </section>
  );
}
