export interface CarouselSlide {
  imageUrl: string;
  titleKey: string;
  subtitleKey: string;
  overlayOpacity: number;
}

export const carouselSlides: CarouselSlide[] = [
  {
    imageUrl: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?ixlib=rb-4.0.3&w=1600&q=80&fm=jpg&fit=crop',
    titleKey: 'hero.slide1.title',
    subtitleKey: 'hero.slide1.subtitle',
    overlayOpacity: 0.25,
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1614032686061-f7123a1759c2?ixlib=rb-4.0.3&w=1600&q=80&fm=jpg&fit=crop',
    titleKey: 'hero.slide2.title',
    subtitleKey: 'hero.slide2.subtitle',
    overlayOpacity: 0.25,
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?ixlib=rb-4.0.3&w=1600&q=80&fm=jpg&fit=crop',
    titleKey: 'hero.slide3.title',
    subtitleKey: 'hero.slide3.subtitle',
    overlayOpacity: 0.3,
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1540648639573-8c848de23f0a?ixlib=rb-4.0.3&w=1600&q=80&fm=jpg&fit=crop',
    titleKey: 'hero.slide4.title',
    subtitleKey: 'hero.slide4.subtitle',
    overlayOpacity: 0.25,
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?ixlib=rb-4.0.3&w=1600&q=80&fm=jpg&fit=crop',
    titleKey: 'hero.slide5.title',
    subtitleKey: 'hero.slide5.subtitle',
    overlayOpacity: 0.25,
  },
  {
    imageUrl: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&w=1600&q=80&fm=jpg&fit=crop',
    titleKey: 'hero.slide6.title',
    subtitleKey: 'hero.slide6.subtitle',
    overlayOpacity: 0.25,
  },
];
