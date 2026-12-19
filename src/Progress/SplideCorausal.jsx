import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';



const slides = [
  { id: 1, label: 'Dish 01', img: '/gothicc.png' },
  { id: 2, label: 'Dish 02', img:'/gothicc.png' },
  { id: 3, label: 'Dish 03', img: '/food.jpg' },
  { id: 4, label: 'Dish 04', img: '/food.jpg' },
];

export default function FoodCarousel() {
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
            src={slide.img}
            alt={slide.label}
            className="h-64 w-full object-cover"
          />
        </SplideSlide>
      ))}
    </Splide>
  );
}
