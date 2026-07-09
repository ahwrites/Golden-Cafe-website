'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UtensilsCrossed, 
  Sparkles, 
  Clock, 
  MapPin, 
  Phone, 
  Users, 
  Calendar, 
  Award, 
  ChefHat, 
  Heart, 
  Send, 
  Star, 
  Menu, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  ArrowDown, 
  CheckCircle2, 
  Map, 
  MessageCircle, 
  ThumbsUp, 
  Activity, 
  Coffee, 
  Flame, 
  Smile 
} from 'lucide-react';

// Define categories matching prompt
type CategoryType = 'all' | 'biriyani' | 'thai' | 'chinese';

interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategoryType;
  image: string;
  isPopular: boolean;
  tags: string[];
}

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

interface GalleryItem {
  id: string;
  category: 'restaurant' | 'kitchen' | 'food' | 'dining' | 'family';
  title: string;
  image: string;
}

export default function Home() {
  // Navigation active states
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Selected Category for Signature Dishes
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');

  // Lightbox for Gallery
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  // Testimonial index
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  // Stats Counters
  const [statistics, setStatistics] = useState([
    { label: 'Signature Dishes', value: 10, target: 15, suffix: '+', icon: UtensilsCrossed },
    { label: 'Happy Customers', value: 800, target: 1200, suffix: '+', icon: Smile },
    { label: 'Fresh Ingredients', value: 0, target: 100, suffix: '% Daily', icon: Flame },
    { label: 'Family Atmosphere', value: 0, target: 100, suffix: '% Friendly', icon: Heart },
  ]);

  // Reservation Form State
  const [reservationForm, setReservationForm] = useState({
    name: '',
    phone: '',
    guests: '2',
    date: '',
    time: '19:00',
    specialRequest: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Signature Dishes Data
  const dishes: Dish[] = useMemo(() => [
    {
      id: 'kacchi-biriyani',
      name: 'Special Kacchi Biriyani',
      description: 'Premium aromatic basmati rice layered with succulent chunks of slow-cooked mutton, seasoned potato, and traditional spices. Prepared in an authentic clay pot sealed with flour dough.',
      price: 450,
      category: 'biriyani',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
      isPopular: true,
      tags: ['Chef Special', 'Traditional', 'Must Try']
    },
    {
      id: 'thai-soup',
      name: 'Special Tom Yum Thai Soup',
      description: 'A luxurious hot and sour soup infused with fresh lemongrass, fragrant kaffir lime leaves, galangal, succulent jumbo shrimp, fresh mushrooms, and authentic Thai herbs.',
      price: 380,
      category: 'thai',
      image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=800&q=80',
      isPopular: true,
      tags: ['Hot & Spicy', 'Authentic']
    },
    {
      id: 'chicken-fried-rice',
      name: 'Sizzling Chicken Fried Rice',
      description: 'Premium long-grain jasmine rice wok-fired with tender flame-grilled chicken strips, organic farm eggs, garden peas, scallions, and signature seasonings.',
      price: 320,
      category: 'chinese',
      image: 'https://images.unsplash.com/photo-1603133872878-a482b5e67c54?auto=format&fit=crop&w=800&q=80',
      isPopular: false,
      tags: ['Wok Fresh', 'Classic']
    },
    {
      id: 'beef-tehari',
      name: 'Old Dhaka Beef Tehari',
      description: 'Traditional short-grain Chinigura rice infused with sharp cold-pressed mustard oil, loaded with tender marinated beef cubes and hot green chilies for an authentic robust punch.',
      price: 350,
      category: 'biriyani',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
      isPopular: true,
      tags: ['Old Dhaka Style', 'Rich Flavor']
    },
    {
      id: 'chicken-chow-mein',
      name: 'Classic Chicken Chow Mein',
      description: 'Golden stir-fried noodles tossed on a screaming hot wok with fresh julienned vegetables, tender chicken slices, and our secret chef’s umami sauce blend.',
      price: 280,
      category: 'chinese',
      image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
      isPopular: false,
      tags: ['Savory', 'House Special']
    },
    {
      id: 'mixed-vegetables',
      name: 'Wok-Fried Garlic Mixed Vegetables',
      description: 'A colorful seasonal selection of crisp local broccoli, carrots, bell peppers, and snap peas quick-tossed in a delicate white wine and garlic reduction sauce.',
      price: 220,
      category: 'chinese',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      isPopular: false,
      tags: ['Healthy', 'Vegetarian']
    }
  ], []);

  // Testimonials matching requirements
  const reviews: Review[] = useMemo(() => [
    {
      id: 'rev1',
      name: 'Jubaer Rahman',
      location: 'Kaliganj, Lalmonirhat',
      rating: 5,
      comment: 'The Special Kacchi Biriyani is absolutely outstanding! The meat was meltingly tender and the rice was incredibly fragrant. Easily the best Biriyani in the entire Kaliganj and Lalmonirhat region. Clean atmosphere and five-star hospitality.',
      date: 'July 5, 2026'
    },
    {
      id: 'rev2',
      name: 'Nusrat Jahan',
      location: 'Dhaka (Visiting Kaliganj)',
      rating: 5,
      comment: 'I did not expect such high-quality Thai dishes in Tushvandar Bazar! The Tom Yum soup tasted exactly like the premium restaurants in Gulshan. Beautiful decoration, family-friendly, and very affordable prices for such luxury taste.',
      date: 'June 28, 2026'
    },
    {
      id: 'rev3',
      name: 'Tahmid Al-Hasan',
      location: 'Rangpur City',
      rating: 5,
      comment: 'Golden Cafe has become our default weekend dinner spot. The Chinese Fried Rice and Chilli Chicken wok dishes are top-tier. Highly recommended for family celebrations—the service is incredibly fast and warm.',
      date: 'May 14, 2026'
    }
  ], []);

  // Gallery items
  const galleryItems: GalleryItem[] = useMemo(() => [
    {
      id: 'gal1',
      category: 'food',
      title: 'Steaming Kacchi Biriyani Plate',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gal2',
      category: 'restaurant',
      title: 'Our Warm Luxury Dining Lounge',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gal3',
      category: 'kitchen',
      title: 'Flame-Fired Wok Cooking by Executive Chef',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gal4',
      category: 'dining',
      title: 'Royal Table Setup with Silverware',
      image: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gal5',
      category: 'family',
      title: 'Unforgettable Family Celebrations',
      image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80'
    }
  ], []);

  // Scroll events: updates sticky glass header, scroll progress, and highlights current nav section
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 50);

      // Simple active section tracker
      const sections = ['hero', 'about', 'categories', 'menu', 'why-choose-us', 'gallery', 'reviews', 'reservation', 'location'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Stats Counters Animation Effect on Mount / View
  useEffect(() => {
    const interval = setInterval(() => {
      setStatistics(prev => 
        prev.map(stat => {
          if (stat.value < stat.target) {
            const increment = Math.ceil((stat.target - stat.value) / 10);
            return { ...stat, value: Math.min(stat.value + increment, stat.target) };
          }
          return stat;
        })
      );
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // Testimonial auto-rotate
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIndex(prev => (prev + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  // Handle category card click -> scroll down and filter
  const selectCategoryFromCard = (cat: CategoryType) => {
    setSelectedCategory(cat);
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Submit Reservation Form
  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setReservationSuccess(true);
      setBookingId('GC-' + Math.floor(100000 + Math.random() * 900000));
    }, 1500);
  };

  const handleResetReservation = () => {
    setReservationSuccess(false);
    setReservationForm({
      name: '',
      phone: '',
      guests: '2',
      date: '',
      time: '19:00',
      specialRequest: ''
    });
  };

  // Filtered dishes
  const filteredDishes = useMemo(() => {
    if (selectedCategory === 'all') return dishes;
    return dishes.filter(dish => dish.category === selectedCategory);
  }, [selectedCategory, dishes]);

  return (
    <div className="relative overflow-hidden font-sans bg-[#111111] text-[#FAF8F5]">
      <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#C62828] rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#D4AF37] rounded-full blur-[100px]"></div>
      </div>
      
      {/* 1. SCROLL PROGRESS BAR */}
      <div 
        className="fixed top-0 left-0 z-50 h-[4px] bg-[#C62828] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
        id="scroll-bar"
      />

      {/* 2. GLASSMORPHISM NAVBAR */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/40 backdrop-blur-md shadow-black/50 py-3 border-b border-white/10' 
            : 'bg-transparent py-5 border-b border-white/5'
        }`}
        id="navbar"
      >
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand */}
            <a href="#hero" className="flex items-center space-x-3 group" id="nav-brand">
              <div className="flex items-center justify-center w-10 h-10 border-2 border-[#D4AF37] rotate-45 group-hover:rotate-90 transition-transform duration-300">
                <UtensilsCrossed className="w-5 h-5 text-[#D4AF37] -rotate-45 group-hover:-rotate-90 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-widest uppercase text-[#FAF8F5]">
                  Golden <span className="text-[#D4AF37]">Cafe</span>
                </span>
                <span className="text-[10px] tracking-widest text-gray-400 uppercase font-bold -mt-1">
                  &amp; Biriyani House
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8" id="nav-desktop-links">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'About', id: 'about' },
                { label: 'Categories', id: 'categories' },
                { label: 'Menu', id: 'menu' },
                { label: 'Why Choose Us', id: 'why-choose-us' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'Reviews', id: 'reviews' },
                { label: 'Reservation', id: 'reservation' },
                { label: 'Location', id: 'location' },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`text-sm font-medium tracking-[0.2em] uppercase transition-colors duration-200 relative py-1 hover:text-[#D4AF37] ${
                    activeSection === link.id ? 'text-[#D4AF37] font-bold' : 'text-[#FAF8F5]'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <motion.div 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block" id="nav-desktop-cta">
              <a 
                href="#reservation" 
                className="px-6 py-2 border border-[#D4AF37] text-[#D4AF37] text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 flex items-center space-x-2"
              >
                <span>Reserve Table</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden" id="nav-mobile-btn">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-[#FAF8F5] hover:text-[#D4AF37] hover:bg-white/5 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Flyout Navigation Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#111111] border-t border-white/10 shadow-black/50"
              id="nav-mobile-flyout"
            >
              <div className="px-4 py-4 space-y-2">
                {[
                  { label: 'Home', id: 'hero' },
                  { label: 'About', id: 'about' },
                  { label: 'Categories', id: 'categories' },
                  { label: 'Menu', id: 'menu' },
                  { label: 'Why Choose Us', id: 'why-choose-us' },
                  { label: 'Gallery', id: 'gallery' },
                  { label: 'Reviews', id: 'reviews' },
                  { label: 'Reservation', id: 'reservation' },
                  { label: 'Location', id: 'location' },
                ].map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-none text-base font-semibold tracking-widest uppercase transition-all duration-200 ${
                      activeSection === link.id 
                        ? 'bg-[#D4AF37]/10 text-[#D4AF37]' 
                        : 'text-[#FAF8F5] hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 border-t border-white/10">
                  <a
                    href="#reservation"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full py-3 text-center rounded-lg bg-[#C62828] text-white font-bold uppercase text-sm shadow-black/50"
                  >
                    Reserve Table Now
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 3. HERO SECTION */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-black"
      >
        {/* Cinematic Backdrop Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80" 
            alt="Golden Cafe Cinematic Restaurant Background" 
            className="w-full h-full object-cover opacity-50 scale-105 animate-[pulse_8s_infinite] transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/90 z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111111] to-transparent z-10" />
        </div>

        {/* Content Container */}
        <div className="relative z-20 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 text-center text-white py-12">
          {/* Micro interaction Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-[#C62828]/20 px-4 py-1.5 rounded-full border border-[#C62828]/40 mb-6"
            id="hero-badge"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-widest font-semibold text-white">
              Authentic Bangla, Thai &amp; Chinese Cuisine
            </span>
          </motion.div>

          {/* Hero Headline */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-tight"
            id="hero-title"
          >
            Taste That Brings <br />
            <span className="italic text-[#D4AF37]">Everyone Together.</span>
          </motion.h1>

          {/* Hero Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
            id="hero-subtitle"
          >
            Serving authentic Bangla Biriyani, Thai &amp; Chinese cuisine with unforgettable rich flavors in the heart of Tushvandar Bazar, Kaliganj.
          </motion.p>

          {/* Hero Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
            id="hero-ctas"
          >
            <a 
              href="#reservation" 
              className="w-full sm:w-auto bg-[#C62828] px-10 py-4 text-white uppercase tracking-widest text-sm font-bold shadow-black/50 hover:brightness-110 transition-all text-center"
            >
              Reserve Table
            </a>
            <a 
              href="#menu" 
              className="w-full sm:w-auto border-b-2 border-[#D4AF37] px-4 py-4 text-white uppercase tracking-widest text-sm font-bold hover:text-[#D4AF37] transition-all text-center"
            >
              Explore Menu
            </a>
          </motion.div>

          {/* Floating review badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="inline-flex items-center space-x-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-black/50 max-w-sm mx-auto"
            id="hero-review-badge"
          >
            <div className="flex -space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <div className="text-left text-xs">
              <p className="font-bold text-white tracking-wide">Loved by local food lovers.</p>
              <p className="text-gray-400">★★★★★ (1000+ happy meals)</p>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden sm:flex flex-col items-center cursor-pointer"
            id="hero-scroll-indicator"
          >
            <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-bold mb-2">Scroll to explore</span>
            <ArrowDown className="w-4 h-4 text-[#D4AF37]" />
          </motion.div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="py-24 relative overflow-hidden bg-[#111111]">
        {/* Subtle decorative shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C62828]/5 rounded-full filter blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl -z-10" />

        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Visual Column */}
            <div className="relative group" id="about-visuals">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 transform transition-transform duration-500 hover:scale-[1.01]">
                <img 
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1000&q=80" 
                  alt="Golden Cafe Happy Family Dining Experience" 
                  className="w-full h-[500px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-wide">Our Pride</span>
                    <span className="text-sm font-semibold tracking-wide">Family First Atmosphere</span>
                  </div>
                  <p className="text-sm text-gray-200">Creating culinary memories together since 2016 in Kaliganj.</p>
                </div>
              </div>

              {/* Floating Badge on Visual */}
              <div 
                className="absolute -top-6 -right-6 z-20 bg-[#C62828] text-white p-6 rounded-2xl shadow-2xl border border-white/20 text-center flex flex-col justify-center items-center"
                id="about-floating-badge"
              >
                <ChefHat className="w-8 h-8 text-[#D4AF37] mb-2" />
                <span className="text-2xl font-serif font-bold">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-200 font-semibold">Authentic spices</span>
              </div>

              {/* Back decorative frame */}
              <div className="absolute -bottom-4 -left-4 w-full h-full border-2 border-[#D4AF37]/30 rounded-2xl -z-10" />
            </div>

            {/* Copy Column */}
            <div className="flex flex-col text-left" id="about-content">
              <div className="inline-flex items-center space-x-2 text-[#C62828] mb-3">
                <span className="h-[2px] w-8 bg-[#C62828]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">Golden Hospitality</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF8F5] mb-6 leading-tight">
                A Place Where Every Meal Becomes a Memory
              </h2>
              <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed mb-10">
                <p className="font-medium text-[#FAF8F5]">
                  Golden Cafe &amp; Biriyani House is more than a restaurant—it&apos;s where families gather, friends celebrate, and every dish is prepared with passion.
                </p>
                <p>
                  From our signature Bangla Biriyani to authentic Thai and Chinese cuisine, every recipe is crafted using quality, hand-picked ingredients and traditional spices with a modern culinary touch.
                </p>
                <p>
                  Whether you&apos;re enjoying lunch, dinner, or celebrating a special occasion with loved ones, we promise delicious food, warm hospitality, and an unforgettable dining experience in the heart of Tushvandar Bazar.
                </p>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10" id="about-stats">
                {statistics.map((stat, i) => (
                  <div key={i} className="flex items-start space-x-3.5">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#C62828]/10 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-[#C62828]" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-serif font-bold text-[#FAF8F5]">
                        {stat.value}{stat.suffix}
                      </h4>
                      <p className="text-xs text-gray-400 font-medium tracking-wide mt-0.5">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FEATURED CATEGORIES SECTION */}
      <section id="categories" className="py-24 bg-[#111111] border-t border-white/10">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 text-[#C62828] mb-3">
              <span className="h-[2px] w-8 bg-[#C62828]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">Masterful Kitchens</span>
              <span className="h-[2px] w-8 bg-[#C62828]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F5] mb-4">
              Explore Our Culinary Pillars
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              We specialize in three distinct culinary traditions, each crafted with specialized recipes and techniques.
            </p>
          </div>

          {/* Three premium cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="categories-grid">
            
            {/* Bangla Biriyani Card */}
            <div 
              onClick={() => selectCategoryFromCard('biriyani')}
              className="group cursor-pointer bg-white/5 rounded-2xl overflow-hidden shadow-black/50 hover:shadow-black/50 transition-all duration-500 transform hover:-translate-y-2 border border-white/10 relative flex flex-col h-full"
              id="category-card-biriyani"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80" 
                  alt="Bangla Biriyani Category" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-black font-bold text-[10px] uppercase tracking-wider">Traditional</span>
                </div>
              </div>
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#FAF8F5] mb-2 group-hover:text-[#C62828] transition-colors duration-200">
                    Bangla Biriyani
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    Traditional rich flavors with perfectly cooked slow-steamed aromatic rice, organic ghee, potato, and melt-in-your-mouth tender meat.
                  </p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C62828] group-hover:text-[#A82020] inline-flex items-center space-x-1.5 pt-4 border-t border-white/10 w-full">
                  <span>View Dishes</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </div>
            </div>

            {/* Thai Cuisine Card */}
            <div 
              onClick={() => selectCategoryFromCard('thai')}
              className="group cursor-pointer bg-white/5 rounded-2xl overflow-hidden shadow-black/50 hover:shadow-black/50 transition-all duration-500 transform hover:-translate-y-2 border border-white/10 relative flex flex-col h-full"
              id="category-card-thai"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=800&q=80" 
                  alt="Thai Cuisine Category" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-1 rounded bg-[#C62828] text-white font-bold text-[10px] uppercase tracking-wider">Aromatic &amp; Herbal</span>
                </div>
              </div>
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#FAF8F5] mb-2 group-hover:text-[#C62828] transition-colors duration-200">
                    Thai Cuisine
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    Expertly balanced sweet, sour, salty, and hot recipes featuring fresh galangal, kaffir lime, lemongrass, and fiery red-hot spices.
                  </p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C62828] group-hover:text-[#A82020] inline-flex items-center space-x-1.5 pt-4 border-t border-white/10 w-full">
                  <span>View Dishes</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </div>
            </div>

            {/* Chinese Cuisine Card */}
            <div 
              onClick={() => selectCategoryFromCard('chinese')}
              className="group cursor-pointer bg-white/5 rounded-2xl overflow-hidden shadow-black/50 hover:shadow-black/50 transition-all duration-500 transform hover:-translate-y-2 border border-white/10 relative flex flex-col h-full"
              id="category-card-chinese"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1603133872878-a482b5e67c54?auto=format&fit=crop&w=800&q=80" 
                  alt="Chinese Cuisine Category" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37] text-black font-bold text-[10px] uppercase tracking-wider">Wok Fried</span>
                </div>
              </div>
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#FAF8F5] mb-2 group-hover:text-[#C62828] transition-colors duration-200">
                    Chinese Cuisine
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    Classic high-heat wok-fired delicacies prepared sizzling fresh with premium house-made sauces and crispy organic vegetables.
                  </p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C62828] group-hover:text-[#A82020] inline-flex items-center space-x-1.5 pt-4 border-t border-white/10 w-full">
                  <span>View Dishes</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. SIGNATURE DISHES SECTION */}
      <section id="menu" className="py-24 bg-[#111111] border-t border-white/10 scroll-mt-20">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 text-[#C62828] mb-3">
              <span className="h-[2px] w-8 bg-[#C62828]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">Our Culinary Jewels</span>
              <span className="h-[2px] w-8 bg-[#C62828]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF8F5] mb-4">
              Golden Signature Dishes
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Each recipe is prepared individually using pure cold-pressed oils, premium imported basmati, and secret family spices.
            </p>
          </div>

          {/* Interactive Category Filter Menu Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12" id="menu-filters">
            {(['all', 'biriyani', 'thai', 'chinese'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  selectedCategory === cat 
                    ? 'bg-[#C62828] text-white shadow-black/50' 
                    : 'bg-white/5 text-[#FAF8F5] border border-white/10 hover:border-[#C62828] hover:text-[#C62828]'
                }`}
              >
                {cat === 'all' ? 'All Masterpieces' : cat === 'biriyani' ? 'Bangla Biriyani' : cat === 'thai' ? 'Thai Cuisine' : 'Chinese Cuisine'}
              </button>
            ))}
          </div>

          {/* Luxury Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-dishes-grid">
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={dish.id}
                  className="group bg-white/5 rounded-2xl overflow-hidden shadow-black/50 hover:shadow-black/50 transition-all duration-500 border border-white/10 flex flex-col h-full relative"
                >
                  {/* Image container */}
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Badges Overlay */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      {dish.isPopular ? (
                        <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-black font-extrabold text-[10px] uppercase tracking-widest shadow-black/50">
                          Popular
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="px-3 py-1 rounded-full bg-[#C62828] text-white font-extrabold text-xs tracking-wider shadow-black/50">
                        ৳{dish.price}
                      </span>
                    </div>

                    {/* Dish category tag bottom-left */}
                    <div className="absolute bottom-4 left-4">
                      <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] text-gray-300 uppercase tracking-widest font-semibold">
                        {dish.category}
                      </span>
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-6 text-left flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#FAF8F5] group-hover:text-[#C62828] transition-colors duration-200">
                          {dish.name}
                        </h3>
                      </div>
                      
                      {/* Short Description */}
                      <p className="text-sm text-gray-400 leading-relaxed mb-6">
                        {dish.description}
                      </p>
                    </div>

                    {/* Tags & Action Row */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {dish.tags.map((tag, idx) => (
                          <span key={idx} className="px-2 py-0.5 text-[9px] bg-[#111111] text-gray-400 rounded font-medium border border-white/10">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action trigger: Reserve Table targeting this menu item */}
                      <a 
                        href="#reservation"
                        onClick={() => setReservationForm(prev => ({...prev, specialRequest: `I would like to order: ${dish.name}`}))}
                        className="w-full block py-2.5 text-center text-xs font-bold uppercase tracking-widest text-[#FAF8F5] border border-white/10 rounded-xl hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300"
                      >
                        Reserve Table &amp; Order
                      </a>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 7. WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-24 bg-[#111111] border-t border-white/10">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 text-[#C62828] mb-3">
              <span className="h-[2px] w-8 bg-[#C62828]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">The Golden standard</span>
              <span className="h-[2px] w-8 bg-[#C62828]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F5] mb-4">
              Why Dining with Us is Different
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              We focus on delivering Dhaka &amp; Dubai fine-dining quality standards with authentic local heart.
            </p>
          </div>

          {/* Grid Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="why-choose-us-grid">
            
            {[
              {
                title: 'Fresh Ingredients Daily',
                desc: 'All herbs, vegetables, poultry, and meat are sourced fresh every single morning from select local farms.',
                icon: Flame
              },
              {
                title: 'Experienced Chefs',
                desc: 'Our culinary maestros boast decades of fine-dining experience in premium hotels in Dhaka and abroad.',
                icon: ChefHat
              },
              {
                title: 'Authentic Taste',
                desc: 'We use premium cold-pressed oils, rich farm-fresh ghee, and import signature secret spices directly from source countries.',
                icon: Award
              },
              {
                title: 'Family Friendly Space',
                desc: 'A spacious, welcoming, and elegant dining space designed to comfortably host family get-togethers and children.',
                icon: Heart
              },
              {
                title: 'Lightning Fast Service',
                desc: 'Your dishes are prepared hot and sizzling on high flame, arriving at your table promptly with maximum freshness.',
                icon: Clock
              },
              {
                title: 'Affordable Premium Quality',
                desc: 'Enjoy international five-star taste and premium dining atmosphere without paying exorbitant fine-dining prices.',
                icon: Sparkles
              },
              {
                title: 'Warm Hospitality',
                desc: 'From our welcoming greeters to our professional waitstaff, we treat every customer like an honored guest.',
                icon: Smile
              },
              {
                title: 'Hygiene & Security Checked',
                desc: 'Fully air-conditioned clean dining hall, sanitized kitchens, pure mineral drinking water systems, and 24/7 CCTV surveillance.',
                icon: CheckCircle2
              }
            ].map((card, i) => (
              <div 
                key={i}
                className="bg-white/5 p-6 rounded-2xl shadow-black/50 border border-white/10 hover:border-[#D4AF37]/40 hover:shadow-black/50 transition-all duration-300 text-left flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#C62828]/5 group-hover:bg-[#C62828] transition-colors duration-300 flex items-center justify-center mb-5">
                    <card.icon className="w-6 h-6 text-[#C62828] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#FAF8F5] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* 8. GALLERY SECTION (Pinterest style masonry layout with Lightbox) */}
      <section id="gallery" className="py-24 bg-[#111111] border-t border-white/10">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 text-[#C62828] mb-3">
              <span className="h-[2px] w-8 bg-[#C62828]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">A Visual Banquet</span>
              <span className="h-[2px] w-8 bg-[#C62828]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F5] mb-4">
              Golden Moments &amp; Dishes
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              Click on any photograph to view in full immersive cinematic detail.
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6" id="gallery-masonry">
            {galleryItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => setLightboxImage(item)}
                className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer shadow-black/50 hover:shadow-black/50 transition-all duration-300 border border-white/10"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                  <span className="px-2.5 py-1 bg-[#D4AF37] text-black text-[9px] uppercase font-bold rounded-md tracking-wider w-max mb-2">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-lg font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-300 flex items-center space-x-1">
                    <span>Click to enlarge</span>
                    <ArrowRight className="w-3 h-3" />
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Gallery Immersive Lightbox Modal */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
              id="gallery-lightbox"
            >
              {/* Close button click overlay */}
              <div className="absolute inset-0" onClick={() => setLightboxImage(null)} />
              
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 z-10 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative max-w-5xl max-h-[80vh] z-10 flex flex-col items-center">
                <img 
                  src={lightboxImage.image} 
                  alt={lightboxImage.title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div className="text-center mt-5 text-white">
                  <span className="px-3 py-1 bg-[#C62828] text-white text-[10px] font-bold uppercase rounded-full tracking-widest">
                    {lightboxImage.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold mt-2.5 tracking-tight text-white">
                    {lightboxImage.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 9. CUSTOMER REVIEWS (Luxury Testimonial Slider) */}
      <section id="reviews" className="py-24 bg-[#111111] relative overflow-hidden border-t border-white/10">
        <div className="absolute top-1/2 left-5 -translate-y-1/2 w-48 h-48 bg-[#C62828]/5 rounded-full filter blur-3xl -z-10" />
        <div className="absolute top-1/2 right-5 -translate-y-1/2 w-48 h-48 bg-[#D4AF37]/5 rounded-full filter blur-3xl -z-10" />

        <div className="px-4 mx-auto max-w-4xl sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 text-[#C62828] mb-3">
              <span className="h-[2px] w-8 bg-[#C62828]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">Honest Voices</span>
              <span className="h-[2px] w-8 bg-[#C62828]" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F5] mb-4">
              What Our Diners Say
            </h2>
            <p className="text-sm text-gray-400">
              We take great pride in making sure every meal is prepared perfectly and served with warm hospitality.
            </p>
          </div>

          {/* Testimonial slider / carousel box */}
          <div className="bg-white/5 rounded-3xl p-8 sm:p-14 shadow-black/50 border border-white/10 relative text-center min-h-[300px] flex flex-col justify-between" id="testimonial-slider">
            
            {/* Quote decoration */}
            <div className="absolute top-8 left-10 text-[#D4AF37]/15 font-serif text-8xl pointer-events-none select-none">
              “
            </div>

            {/* Content Swapper */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReviewIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Stars */}
                <div className="flex items-center justify-center space-x-1.5">
                  {[...Array(reviews[activeReviewIndex].rating)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                {/* Comment */}
                <blockquote className="font-serif text-lg sm:text-2xl font-medium italic text-[#FAF8F5] leading-relaxed max-w-2xl mx-auto">
                  &ldquo;{reviews[activeReviewIndex].comment}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="pt-4 border-t border-white/10 max-w-xs mx-auto">
                  <cite className="not-italic block font-serif text-base sm:text-lg font-bold text-[#FAF8F5]">
                    {reviews[activeReviewIndex].name}
                  </cite>
                  <span className="text-xs text-[#C62828] tracking-widest uppercase font-bold mt-1 block">
                    {reviews[activeReviewIndex].location}
                  </span>
                  <span className="text-[10px] text-gray-400 font-medium tracking-wide mt-1 block">
                    Verified Guest &bull; {reviews[activeReviewIndex].date}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Controls / Indicators */}
            <div className="flex items-center justify-between mt-10">
              <button
                onClick={() => setActiveReviewIndex(prev => (prev - 1 + reviews.length) % reviews.length)}
                className="p-2.5 rounded-full border border-white/10 text-[#FAF8F5] hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Dots */}
              <div className="flex items-center space-x-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveReviewIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeReviewIndex === idx ? 'w-6 bg-[#C62828]' : 'w-2 bg-gray-300'
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveReviewIndex(prev => (prev + 1) % reviews.length)}
                className="p-2.5 rounded-full border border-white/10 text-[#FAF8F5] hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300"
                aria-label="Next Review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 10. RESERVATION SECTION */}
      <section id="reservation" className="py-24 bg-[#111111] relative overflow-hidden border-t border-white/10 scroll-mt-10">
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(#C62828_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.02] pointer-events-none" />

        <div className="px-4 mx-auto max-w-5xl sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white/5 rounded-3xl overflow-hidden shadow-black/50 border border-white/10">
            
            {/* Promo Info Side Bar Column (5cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#C62828] to-[#9E1A1A] text-white p-8 sm:p-12 text-left flex flex-col justify-between relative overflow-hidden" id="reservation-info-sidebar">
              {/* Backglow overlay */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/15 rounded-full filter blur-3xl" />
              
              <div className="space-y-8 relative z-10">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <span className="text-[10px] tracking-widest uppercase font-bold text-gray-200">Pre-Book Your Dining</span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                    Secure Your Table
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    Reserve in advance to skip the weekend queue, secure our private family cabins, or request specific chef customized preparations.
                  </p>
                </div>

                {/* Specific features list */}
                <div className="space-y-4 pt-6 border-t border-white/10">
                  <div className="flex items-start space-x-3 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <span>Free immediate online confirmation</span>
                  </div>
                  <div className="flex items-start space-x-3 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <span>Special air-conditioned cabins for families</span>
                  </div>
                  <div className="flex items-start space-x-3 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <span>Pre-order signature dishes in advance</span>
                  </div>
                  <div className="flex items-start space-x-3 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <span>Complimentary dessert for birthdays/anniversaries</span>
                  </div>
                </div>
              </div>

              {/* Quick call info */}
              <div className="pt-8 mt-8 border-t border-white/10 relative z-10 flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-200 tracking-wider uppercase font-bold">Prefer calling directly?</p>
                  <a href="tel:+8801711223344" className="text-sm font-bold hover:text-[#D4AF37] transition-all">
                    +880 1711 223344
                  </a>
                </div>
              </div>
            </div>

            {/* Booking Form Column (7cols) */}
            <div className="lg:col-span-7 p-8 sm:p-12 text-left" id="reservation-form-container">
              
              <AnimatePresence mode="wait">
                {!reservationSuccess ? (
                  <motion.div
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3 className="font-serif text-2xl font-bold text-[#FAF8F5] mb-1">
                      Online Reservation Form
                    </h3>
                    <p className="text-xs text-gray-400 mb-8">
                      Please enter your contact information and scheduling preferences.
                    </p>

                    <form onSubmit={handleReservationSubmit} className="space-y-5">
                      
                      {/* Name input */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                          Full Name <span className="text-[#C62828]">*</span>
                        </label>
                        <input 
                          type="text"
                          required
                          value={reservationForm.name}
                          onChange={(e) => setReservationForm({...reservationForm, name: e.target.value})}
                          placeholder="e.g. Jubaer Rahman"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent text-sm bg-gray-50/50"
                        />
                      </div>

                      {/* Phone & Date grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Phone */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Phone Number <span className="text-[#C62828]">*</span>
                          </label>
                          <input 
                            type="tel"
                            required
                            value={reservationForm.phone}
                            onChange={(e) => setReservationForm({...reservationForm, phone: e.target.value})}
                            placeholder="e.g. +880 1712 345678"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent text-sm bg-gray-50/50"
                          />
                        </div>

                        {/* Guests count */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Number of Guests <span className="text-[#C62828]">*</span>
                          </label>
                          <select 
                            value={reservationForm.guests}
                            onChange={(e) => setReservationForm({...reservationForm, guests: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent text-sm bg-gray-50/50"
                          >
                            <option value="1">1 Person</option>
                            <option value="2">2 Persons</option>
                            <option value="4">4 Persons (Family Table)</option>
                            <option value="6">6 Persons (Large Family)</option>
                            <option value="10">10+ Persons (Party cabin)</option>
                          </select>
                        </div>
                      </div>

                      {/* Date & Time grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Date */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Select Date <span className="text-[#C62828]">*</span>
                          </label>
                          <input 
                            type="date"
                            required
                            value={reservationForm.date}
                            onChange={(e) => setReservationForm({...reservationForm, date: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent text-sm bg-gray-50/50"
                          />
                        </div>

                        {/* Time */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                            Select Time <span className="text-[#C62828]">*</span>
                          </label>
                          <input 
                            type="time"
                            required
                            value={reservationForm.time}
                            onChange={(e) => setReservationForm({...reservationForm, time: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent text-sm bg-gray-50/50"
                          />
                        </div>
                      </div>

                      {/* Special Request */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                          Special Request &amp; Food Pre-orders
                        </label>
                        <textarea 
                          rows={3}
                          value={reservationForm.specialRequest}
                          onChange={(e) => setReservationForm({...reservationForm, specialRequest: e.target.value})}
                          placeholder="e.g. Please arrange a baby chair, or pre-order 2 portions of Special Kacchi Biriyani..."
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:border-transparent text-sm bg-gray-50/50 resize-none"
                        />
                      </div>

                      {/* Submit CTA */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 rounded-xl bg-[#C62828] hover:bg-[#A82020] text-white text-xs uppercase font-extrabold tracking-widest shadow-black/50 hover:shadow-black/50 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/10 border-t-transparent rounded-full animate-spin" />
                            <span>Confirming details...</span>
                          </>
                        ) : (
                          <>
                            <span>Reserve Your Table</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>

                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-10 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#111111] border-2 border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-black/50 animate-bounce">
                      <CheckCircle2 className="w-9 h-9 text-[#C62828]" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-3xl font-bold text-[#FAF8F5]">
                        Reservation Confirmed!
                      </h3>
                      <p className="text-sm text-gray-400 max-w-md mx-auto">
                        Assalamu Alaikum, **{reservationForm.name}**. Your table at Golden Cafe &amp; Biriyani House has been successfully secured.
                      </p>
                    </div>

                    {/* Booking Details Glass Card */}
                    <div className="w-full max-w-sm bg-[#111111] p-6 rounded-2xl border border-[#D4AF37]/30 text-left space-y-3.5 shadow-black/50">
                      <div className="flex justify-between items-center text-xs pb-2.5 border-b border-white/10">
                        <span className="text-gray-400 font-semibold uppercase tracking-wider">Booking ID</span>
                        <span className="font-mono font-bold text-[#C62828] text-sm">{bookingId}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-400">Date</span>
                        <span className="font-bold text-[#FAF8F5]">{reservationForm.date}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-400">Time</span>
                        <span className="font-bold text-[#FAF8F5]">{reservationForm.time}</span>
                      </div>
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-400">Guests</span>
                        <span className="font-bold text-[#FAF8F5]">{reservationForm.guests} Persons</span>
                      </div>
                      {reservationForm.specialRequest && (
                        <div className="pt-2 text-xs border-t border-white/10">
                          <span className="text-gray-400 font-semibold block mb-0.5">Special Requests:</span>
                          <span className="text-gray-400 block italic">&ldquo;{reservationForm.specialRequest}&rdquo;</span>
                        </div>
                      )}
                    </div>

                    <p className="text-[11px] text-gray-400">
                      A copy of this confirmation has been generated in our server logs. Please show this screen on your mobile phone upon arrival.
                    </p>

                    <button
                      onClick={handleResetReservation}
                      className="px-6 py-2.5 rounded-xl border border-[#111111]/15 text-[#FAF8F5] hover:bg-[#C62828] hover:text-white hover:border-[#C62828] transition-all duration-300 text-xs font-bold uppercase tracking-widest"
                    >
                      Book Another Table
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>
        </div>
      </section>

      {/* 11. LOCATION SECTION (Large embedded stylish Vector map representation) */}
      <section id="location" className="py-24 bg-[#111111] relative overflow-hidden border-t border-white/10">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Info panel column (5cols) */}
            <div className="lg:col-span-5 text-left space-y-8" id="location-details">
              
              <div className="space-y-3">
                <div className="inline-flex items-center space-x-2 text-[#C62828]">
                  <span className="h-[2px] w-8 bg-[#C62828]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C62828]">Visit Us Today</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FAF8F5] leading-tight">
                  Tushvandar Bazar
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We are conveniently situated at the heart of Tushvandar Bazar in Kaliganj Upazila, Lalmonirhat District, Bangladesh. Easily reachable from Rangpur or Lalmonirhat highway routes.
                </p>
              </div>

              {/* Specific info rows */}
              <div className="space-y-4">
                
                {/* Address block */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white/5 border border-white/10 shadow-black/50">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#C62828]/5 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#C62828]" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#FAF8F5] text-base">Address</h4>
                    <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                      Golden Cafe &amp; Biriyani House <br />
                      Tushvandar Bazar, Kaliganj, Lalmonirhat, Bangladesh
                    </p>
                  </div>
                </div>

                {/* Opening Hours block */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white/5 border border-white/10 shadow-black/50">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#C62828]/5 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#C62828]" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#FAF8F5] text-base">Opening Hours</h4>
                    <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                      Open Every Day: **11:00 AM – 11:00 PM** <br />
                      <span className="text-[#C62828] font-semibold">Kitchen closes at 10:45 PM</span>
                    </p>
                  </div>
                </div>

                {/* Hotlines block */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white/5 border border-white/10 shadow-black/50">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#C62828]/5 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#C62828]" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[#FAF8F5] text-base">Direct Contact Hotlines</h4>
                    <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                      Booking: +880 1711 223344 <br />
                      Takeaway / Delivery: +880 1711 556677
                    </p>
                  </div>
                </div>

              </div>

              {/* Call Now and Get Directions CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <a 
                  href="tel:+8801711223344"
                  className="px-6 py-3.5 rounded-xl bg-[#C62828] hover:bg-[#A82020] text-white font-bold text-xs uppercase tracking-widest text-center shadow-black/50 hover:shadow-black/50 transition-all flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us Now</span>
                </a>
                <a 
                  href="https://maps.google.com/?q=Tushvandar+Bazar+Kaliganj+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C62828] hover:text-[#C62828] text-center text-xs font-bold uppercase tracking-widest text-[#FAF8F5] transition-all flex items-center justify-center space-x-2"
                >
                  <Map className="w-4 h-4" />
                  <span>Get Driving Directions</span>
                </a>
              </div>

            </div>

            {/* Stylized Vector Map representation column (7cols) */}
            <div className="lg:col-span-7" id="location-map-wrapper">
              <div className="relative rounded-3xl overflow-hidden h-[450px] bg-[#E8E6E0] border border-white/10 shadow-black/50 group">
                {/* Satellite stylized map visual layer */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80" 
                    alt="Map visual satellite background" 
                    className="w-full h-full object-cover opacity-15 grayscale scale-102 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* High contrast vector stylized roadmap lines overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#111111]/80 via-transparent to-[#D4AF37]/10" />
                </div>

                {/* Stylish Map UI Card inside */}
                <div className="absolute inset-x-4 top-4 z-10 bg-black/90 backdrop-blur-md p-4 rounded-2xl shadow-black/50 border border-white/10 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                  <div className="flex items-center space-x-3 text-left">
                    <div className="w-10 h-10 rounded-full bg-[#C62828] flex items-center justify-center text-white">
                      <UtensilsCrossed className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-bold text-[#FAF8F5]">Golden Cafe &amp; Biriyani House</h4>
                      <p className="text-[11px] text-gray-400">Tushvandar Bazar, KaliganjUpazila, Bangladesh</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#C62828]/10 text-[#C62828] text-[10px] font-bold uppercase tracking-wider shrink-0 flex items-center space-x-1 animate-pulse">
                    <span className="w-1.5 h-1.5 bg-[#C62828] rounded-full inline-block" />
                    <span>Always Open for Diners</span>
                  </span>
                </div>

                {/* Centered stylized custom map pin */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  
                  {/* Pulsing ripples */}
                  <div className="absolute w-20 h-20 bg-[#C62828]/20 rounded-full animate-ping pointer-events-none -mt-4" />
                  <div className="absolute w-36 h-36 bg-[#D4AF37]/10 rounded-full animate-[pulse_3s_infinite] pointer-events-none -mt-12" />

                  {/* Marker Pin bubble */}
                  <div className="relative bg-white/5 text-[#FAF8F5] px-4 py-2 rounded-xl shadow-2xl border border-[#D4AF37] flex items-center space-x-2 z-10 transform hover:scale-105 transition-all">
                    <div className="w-2 h-2 bg-[#C62828] rounded-full" />
                    <span className="font-serif text-xs font-bold">We are here!</span>
                  </div>
                  {/* Pin stem */}
                  <div className="w-1.5 h-6 bg-[#C62828] -mt-1 shadow-black/50" />
                  {/* Pin shadow anchor */}
                  <div className="w-4 h-2.5 bg-black/30 rounded-full filter blur-sm" />
                </div>

                {/* Map Utilities Corner Badge */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-center text-left">
                  <div className="bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-xl text-[10px] space-y-0.5">
                    <p className="font-bold">Coordinates</p>
                    <p className="font-mono text-gray-300">25.8853° N, 89.2198° E</p>
                  </div>
                  
                  {/* Live traffic indicator */}
                  <div className="bg-black/90 backdrop-blur-md px-3 py-2 rounded-xl shadow-black/50 border border-white/10 flex items-center space-x-2">
                    <Activity className="w-3.5 h-3.5 text-[#C62828]" />
                    <span className="text-[10px] font-bold text-gray-300 tracking-wide uppercase">Clean Highway Route</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer id="footer" className="bg-[#111111] text-gray-300 pt-20 pb-28 border-t border-white/5 relative z-10">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left mb-16" id="footer-columns">
            
            {/* Column 1: Brand & Logo */}
            <div className="space-y-6" id="footer-col-brand">
              <a href="#hero" className="flex items-center space-x-3 group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#C62828] group-hover:rotate-12 transition-transform duration-300">
                  <UtensilsCrossed className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white">
                    Golden <span className="text-[#C62828]">Cafe</span>
                  </span>
                  <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-bold -mt-1">
                    &amp; Biriyani House
                  </span>
                </div>
              </a>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Enjoy authentic premium Bangla Biriyani, balanced herbal Thai, and classic wok-fired Chinese dishes at Tushvandar Bazar. Fresh ingredients, professional chefs, and unforgettable flavors daily.
              </p>
              {/* Trust badges */}
              <div className="flex items-center space-x-3">
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] uppercase font-bold tracking-widest text-white">
                  Air Conditioned
                </div>
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded text-[10px] uppercase font-bold tracking-widest text-white">
                  Halal Food
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-6" id="footer-col-links">
              <h4 className="font-serif text-lg font-bold text-white relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2px] after:bg-[#C62828]">
                Quick Links
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm">
                {[
                  { name: 'Home Landing', id: 'hero' },
                  { name: 'About Kitchen', id: 'about' },
                  { name: 'Dishes Menu', id: 'menu' },
                  { name: 'Moments Gallery', id: 'gallery' },
                  { name: 'Testimonials', id: 'reviews' },
                  { name: 'Online Reservation', id: 'reservation' },
                  { name: 'Location & Map', id: 'location' }
                ].map((link, idx) => (
                  <li key={idx}>
                    <a 
                      href={`#${link.id}`} 
                      className="hover:text-[#C62828] transition-colors duration-200 block py-0.5"
                    >
                      &bull; {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Opening Hours */}
            <div className="space-y-6" id="footer-col-hours">
              <h4 className="font-serif text-lg font-bold text-white relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2px] after:bg-[#C62828]">
                Opening Hours
              </h4>
              <ul className="space-y-4 text-xs sm:text-sm">
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span>Saturday – Friday</span>
                  <span className="font-bold text-white">11:00 AM – 11:00 PM</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span>Chef special buffet days</span>
                  <span className="font-bold text-white">Tuesdays &amp; Thursdays</span>
                </li>
                <li className="flex justify-between items-center pb-2">
                  <span>Home Delivery Hotlines</span>
                  <span className="font-bold text-[#D4AF37]">12:00 PM – 10:30 PM</span>
                </li>
              </ul>
              <p className="text-[10px] text-gray-400 italic leading-relaxed">
                * Kitchen closes exactly at 10:45 PM. Pre-ordering of Biriyani pots in large sizes is available with 4-hour advanced notice.
              </p>
            </div>

            {/* Column 4: Contact & Socials */}
            <div className="space-y-6" id="footer-col-contact">
              <h4 className="font-serif text-lg font-bold text-white relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2px] after:bg-[#C62828]">
                Connect with Us
              </h4>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Have questions or need custom buffet booking for events? Connect on our hotlines or official social media channels.
              </p>
              
              {/* Contact numbers list */}
              <div className="text-xs sm:text-sm space-y-1 text-gray-400">
                <p>Phone: <span className="text-white font-bold">+880 1711 223344</span></p>
                <p>WhatsApp: <span className="text-[#D4AF37] font-bold">+880 1711 556677</span></p>
                <p>Email: <span className="text-white">info@goldenbiriyani.com</span></p>
              </div>

              {/* Social Icons row */}
              <div className="flex items-center space-x-3.5 pt-2">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C62828] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10"
                  aria-label="Facebook Page"
                >
                  <span className="font-bold text-xs uppercase">fb</span>
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C62828] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10"
                  aria-label="Instagram Page"
                >
                  <span className="font-bold text-xs uppercase">ig</span>
                </a>
                <a 
                  href="https://wa.me/8801711556677" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#C62828] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10"
                  aria-label="WhatsApp Hotline"
                >
                  <span className="font-bold text-xs uppercase">wa</span>
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Copyright bar */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <p>&copy; 2026 Golden Cafe &amp; Biriyani House. All Rights Reserved.</p>
            <div className="flex items-center space-x-4">
              <a href="#about" className="hover:text-white transition-all">Privacy Policy</a>
              <span>&bull;</span>
              <a href="#about" className="hover:text-white transition-all">Terms of Dining</a>
              <span>&bull;</span>
              <a href="#location" className="hover:text-white transition-all">Sitemap</a>
            </div>
          </div>

        </div>
      </footer>

      {/* 13. FLOATING ACTION UTILITIES (WhatsApp Chat & Sticky Reservation trigger) */}
      
      {/* WhatsApp chat bubble */}
      <a 
        href="https://wa.me/8801711556677?text=Assalamu%20Alaikum,%20I'd%20like%20to%20reserve%20a%20table%20or%20pre-order%20some%20food!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 sm:bottom-8 right-6 z-40 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform duration-300 border-2 border-white/20"
        id="floating-whatsapp"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
        </span>
      </a>

      {/* Mobile Sticky bottom reserve table bar - visible only on mobile */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-t border-white/10 px-4 py-3 flex lg:hidden items-center justify-between"
        id="mobile-sticky-reserve-bar"
      >
        <div className="text-left">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Golden Cafe</p>
          <p className="text-xs font-bold text-[#FAF8F5]">Tushvandar Bazar</p>
        </div>
        <a 
          href="#reservation"
          className="px-6 py-3 rounded-xl bg-[#C62828] text-white text-xs font-bold uppercase tracking-widest shadow-black/50"
        >
          Book Your Table
        </a>
      </div>

    </div>
  );
}
