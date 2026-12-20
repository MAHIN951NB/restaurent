import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { use } from 'react';




export default function FoodCarousel({data}) {
  const slides = use(data)


  return (
    <Splide
      aria-label="Featured Dishes"
      options={{
        type: 'loop',
        perPage: 3,
        autoplay: true,
        breakpoints: {
          768: {
            perPage: 1,
          },
        },
      }}
    >
      {slides.map((slide) => (
        <SplideSlide key={slide.id}>
          <img
            src={slide.image}
            alt={slide.label}
            className="h-64 w-full object-cover"
          />
        </SplideSlide>
      ))}
    </Splide>
  );
}
