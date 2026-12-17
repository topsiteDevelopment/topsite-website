import { Carousel } from "@/components/sections/carousel/Carousel";
import { ServiceCard, type ServiceCardProps } from "./ServiceCard";
import Section from "@/components/sections/section/Section";

/** Cards that fit in one row on wide screens (lg and up). */
const MAX_PER_ROW = 5;

export interface ServiceCardsProps {
  services: ServiceCardProps[];
  /** The carousel's accessible name. */
  label?: string;
}

/**
 * Service cards: a swipeable carousel while they don't fit in one row, and a
 * centred row of up to five from `lg` up. More than five never fit, so then
 * it stays a carousel at every width, with arrows from `md` up.
 */
export function ServiceCards({ services, label = "Services" }: ServiceCardsProps) {
  const fitsInRow = services.length <= MAX_PER_ROW;

  return (
    <Carousel
      label={label}
      mobileOnly={fitsInRow}
      breakpoint="lg"
      gridGap="normal"
      showDots
      showArrows={fitsInRow ? false : "desktop"}
      // Phones show the edge of the next card, so it's clear you can swipe.
      slideClassName="basis-[75%] sm:basis-[45%] md:basis-1/3 lg:basis-1/5"
    >
      {services.map((service) => (
        <ServiceCard key={service.href} {...service} />
      ))}

    </Carousel>
    
  );
}
