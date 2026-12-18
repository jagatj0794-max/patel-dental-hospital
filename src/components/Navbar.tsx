/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, MapPin, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId, ContactInfo } from '../types';
import { serviceService, isApprovedServiceSlug } from '../utils/serviceData';
import { trackPhoneClick, trackAppointmentCTAClick } from '../utils/analytics';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  openAppointmentModal: () => void;
  contactInfo?: ContactInfo;
  language: 'en' | 'gu';
  setLanguage: (lang: 'en' | 'gu') => void;
}

const NAV_TRANSLATIONS: Record<string, string> = {
  // Top Level
  'Home': 'હોમ',
  'About Us': 'અમારા વિશે',
  'Why Choose Us?': 'અમને શા માટે પસંદ કરો?',
  'Dental Tourism': 'ડેન્ટલ ટૂરિઝમ',
  'Services': 'સારવાર',
  'Dental Blog': 'ડેન્ટલ બ્લોગ',
  'Contact Us': 'સંપર્ક કરો',
  'Free Consultation': 'ફ્રી પુછપરછ',

  // ABOUT US DROPDOWN
  'Meet Doctors': 'ડૉક્ટરોને મળો',
  'Technology': 'ટેક્નોલોજી',
  'Social Service': 'સામાજિક સેવા',
  'Gallery': 'ગેલેરી',

  // SERVICES DROPDOWN
  'Dental Implants': 'ડેન્ટલ ઇમ્પ્લાન્ટ્સ',
  'Full Mouth Rehabilitation': 'ફુલ માઉથ રિહેબિલિટેશન',
  'Oral Submucous Fibrosis (OSMF) Treatment & Surgery in Rajkot': 'ઓરલ સબમ્યુકસ ફાઇબ્રોસિસ (OSMF) ટ્રીટમેન્ટ અને સર્જરી',
  'Oral Submucous Fibrosis (OSMF)': 'ઓરલ સબમ્યુકસ ફાઇબ્રોસિસ (OSMF)',
  'OSMF Treatment & Surgery': 'OSMF ટ્રીટમેન્ટ અને સર્જરી',
  'Invisible Aligners': 'ઇનવિઝિબલ એલાઇનર્સ',
  'Single Sitting Root Canal Treatment': 'સિંગલ સિટિંગ રૂટ કેનલ ટ્રીટમેન્ટ',
  'Smile Makeover': 'સ્માઇલ મેકઓવર',
  'Crowns & Bridges': 'ક્રાઉન્સ અને બ્રિજિસ',
  'Pediatric Dentistry': 'બાળકોની ડેન્ટિસ્ટ્રી',
  'Teeth Whitening': 'દાંત સફેદ કરવાની સારવાર',
  'Braces Treatment': 'બ્રેસિસ ટ્રીટમેન્ટ',
  'Wisdom Tooth Surgery': 'વિઝડમ ટૂથ સર્જરી',
  'Tooth Coloured Filling': 'ટૂથ કલર્ડ ફિલિંગ (કોમ્પોઝિટ ફિલિંગ)',
  'Tooth Coloured Filling (Composite Filling)': 'ટૂથ કલર્ડ ફિલિંગ (કોમ્પોઝિટ ફિલિંગ)',
  'Tooth Coloured Filling\n(Composite Filling)': 'ટૂથ કલર્ડ ફિલિંગ (કોમ્પોઝિટ ફિલિંગ)',
  'Same Day Fix Teeth': 'સેમ ડે ફિક્સ ટીથ',
};

const DEFAULT_NAV_SERVICES = [
  { label: 'Dental Implants', id: 'services/dental-implants' },
  { label: 'Invisible Aligners', id: 'services/invisible-aligners' },
  { label: 'Pediatric Dentistry', id: 'services/pediatric-dentistry' },
  { label: 'Braces Treatment', id: 'services/braces-treatment' },
  { label: 'Smile Makeover', id: 'services/smile-makeover' },
  { label: 'Full Mouth Rehabilitation', id: 'services/full-mouth-rehabilitation' },
  { label: 'Crowns & Bridges', id: 'services/crowns-bridges' },
  { label: 'Single Sitting Root Canal Treatment', id: 'services/root-canal-treatment' },
  { label: 'Teeth Whitening', id: 'services/teeth-whitening' },
  { label: 'Wisdom Tooth Surgery', id: 'services/wisdom-tooth-surgery' },
  { label: 'Tooth Coloured Filling', id: 'services/tooth-coloured-filling' },
  { label: 'Oral Submucous Fibrosis (OSMF)', id: 'services/oral-submucous-fibrosis-osmf-treatment-rajkot' }
];

const navHierarchy = [
  { label: 'Home', id: 'home' },
  { 
    label: 'About Us', 
    id: 'about',
    dropdown: [
      { label: 'Meet Doctors', id: 'doctors' },
      { label: 'Technology', id: 'technology' },
      { label: 'Social Service', id: 'social-service' },
      { label: 'Gallery', id: 'gallery' },
    ]
  },
  {
    label: 'Why Choose Us?',
    id: 'why-choose-us',
  },

  {
    label: 'Dental Tourism',
    id: 'international',
  },
  {
    label: 'Services',
    id: 'services',
    dropdown: DEFAULT_NAV_SERVICES
  },
  {
    label: 'Dental Blog',
    id: 'blogs',
  },
  {
    label: 'Contact Us',
    id: 'contact'
  }
];

export default function Navbar({ currentPage, setCurrentPage, openAppointmentModal, contactInfo, language, setLanguage }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [dynamicServices, setDynamicServices] = useState<{ label: string; id: string }[]>(DEFAULT_NAV_SERVICES);

  // Map route IDs to canonical URL path destinations for search engines and AI crawlers
  const getHref = (id: string) => {
    if (id.startsWith('http://') || id.startsWith('https://') || id.startsWith('tel:') || id.startsWith('mailto:') || id.startsWith('wa.me')) {
      return id;
    }
    if (id === 'admin' || id.startsWith('admin/')) {
      return `/${id}/`;
    }

    const prefix = language === 'en' ? '/en' : '';

    if (id === 'home') return language === 'en' ? '/en/' : '/';
    if (id === 'about') return `${prefix}/doctors/`;
    if (id === 'services' || id === 'treatments') return `${prefix}/services/`;
    if (id === 'academy' || id === 'blogs') return `${prefix}/blogs/`;
    if (id === 'implants') return `${prefix}/services/dental-implants/`;
    if (id === 'aligners' || id === 'clear-aligners' || id === 'invisible-aligners') return `${prefix}/services/invisible-aligners/`;
    if (id === 'kids' || id === 'pediatric' || id === 'pediatric-dentistry') return `${prefix}/services/pediatric-dentistry/`;
    if (id === 'braces' || id === 'braces-treatment') return `${prefix}/services/braces-treatment/`;
    if (id.startsWith('services/') || id.startsWith('blog/')) return `${prefix}/${id}/`;
    return `${prefix}/${id}/`;
  };

  // Fetch active services dynamically
  useEffect(() => {
    let active = true;
    const fetchServices = async () => {
      try {
        const services = await serviceService.getServices();
        if (active && services && services.length > 0) {
          const activeServices = services
            .filter(s => s.is_active && isApprovedServiceSlug(s.slug) && !s.title?.toLowerCase().includes('bone graft'))
            .map(s => ({
              label: (s.slug === 'oral-submucous-fibrosis-osmf-treatment-rajkot' || s.title?.toLowerCase().includes('osmf'))
                ? 'Oral Submucous Fibrosis (OSMF)'
                : s.title,
              id: `services/${s.slug}`
            }));
          if (activeServices.length > 0) {
            setDynamicServices(activeServices);
          }
        }
      } catch (err) {
        console.error('Failed to load active services for navbar dropdown:', err);
      }
    };
    fetchServices();
    return () => {
      active = false;
    };
  }, []);

  // Monitor scroll height to apply sticky blur and premium border
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (id: string) => {
    if (id === 'no-services') return;
    // Basic navigation handling - cast as PageId since some routes are mock
    setCurrentPage(id as PageId);
    setIsOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id === 'admin' || id.startsWith('admin/')) { window.location.hash = id; } else { const p = getHref(id); if (typeof window !== 'undefined' && window.location.pathname !== p) { window.history.pushState({}, '', p); } }
  };

  const toggleMobileDropdown = (id: string) => {
    if (mobileExpanded === id) {
      setMobileExpanded(null);
    } else {
      setMobileExpanded(id);
    }
  };

  // Replace default services dropdown with dynamically loaded ones
  const menuItems = navHierarchy.map(item => {
    if (item.id === 'treatments') {
      return {
        ...item,
        dropdown: dynamicServices.length > 0
          ? dynamicServices
          : [{ label: 'No Services Available', id: 'no-services' }]
      };
    }
    return item;
  });

  const isItemActive = (item: typeof navHierarchy[0] | typeof menuItems[0]) => {
    if (currentPage === item.id) return true;
    if (item.id === 'treatments' && currentPage.startsWith('services/')) return true;
    return false;
  };

  return (
    <header
      id="app-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-white/85 backdrop-blur-md shadow-sm border-b border-gray-100/60'
      }`}
    >
      {/* Top Bar */}
      <div 
        className="bg-gradient-to-r from-[#1488CC] via-[#20B2AA] to-[#6BCB3C] w-full h-[40px] opacity-100 transition-all duration-300 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between text-white text-[13px] font-medium tracking-wide">
          <div 
            onClick={() => trackPhoneClick(contactInfo?.phoneRaw || '+919510397046', 'Navbar Top Bar')}
            className="flex items-center space-x-0 gap-1.5 sm:gap-[10px] cursor-pointer hover:opacity-90 active:scale-95 transition-all"
          >
            <Phone className="h-4.5 w-4.5 sm:h-[21px] sm:w-[21px] shrink-0" fill="#FF4D4F" stroke="#FF4D4F" />
            <span className="font-bold text-[13.5px] sm:text-[17px] text-white leading-none select-all">{contactInfo?.phone || '+91 9510397046'}</span>
          </div>
          <div className="flex items-center space-x-4 lg:space-x-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">
                {language === 'gu' ? 'રાજકોટ, ગુજરાત, ભારત' : 'Rajkot, Gujarat, India'}
              </span>
              <span className="sm:hidden">
                {language === 'gu' ? 'રાજકોટ, ભારત' : 'Rajkot, India'}
              </span>
            </div>
            
            {/* Desktop Language Switch (Top Bar Placement) */}
            <div id="desktop-language-toggle" className="hidden lg:inline-flex items-center bg-white/15 rounded-lg p-0.5 border border-white/25">
              <button 
                onClick={() => setLanguage('gu')} 
                className={`px-3 py-1 rounded-md text-[12px] font-bold transition-all duration-200 ${language === 'gu' ? 'bg-white text-[#0D9488] shadow-sm' : 'text-white/85 hover:text-white hover:bg-white/5'}`}
              >
                ગુજરાતી
              </button>
              <button 
                onClick={() => setLanguage('en')} 
                className={`px-3 py-1 rounded-md text-[12px] font-bold transition-all duration-200 ${language === 'en' ? 'bg-white text-[#0D9488] shadow-sm' : 'text-white/85 hover:text-white hover:bg-white/5'}`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`transition-all duration-300 ${
        isScrolled 
          ? 'py-0.5 sm:py-1.5 lg:py-2' 
          : 'py-1 sm:py-3 lg:py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-nowrap">
            {/* Logo Brand */}
            <a
              id="navbar-brand"
              href={getHref('home')}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('home');
              }}
              className="flex items-center cursor-pointer group shrink-0 w-fit"
            >
              <img 
                id="navbar-brand-logo-img"
                  fetchPriority="high"
                src="/best-dental-hospital-rajkot.png" 
                alt="Patel Dental Hospital Logo"
                width={204}
                height={70}
                decoding="async"
                className="w-auto h-[40px] sm:h-[60px] lg:h-[72px] object-contain transition-all duration-300 group-hover:scale-[1.02] origin-left bg-transparent rounded-lg max-w-[65vw] sm:max-w-[340px] lg:max-w-[380px] xl:max-w-[500px]"
              />
            </a>

            {/* Center Desktop Navigation */}
            <div className="hidden lg:flex flex-nowrap items-center justify-end flex-grow mx-2 xl:mx-4 xl:space-x-1.5 z-50 relative">
              {menuItems.map((item) => (
                <div 
                  key={item.id}
                  className="relative group px-1.5 xl:px-3 2xl:px-3.5 h-full shrink-0"
                  onMouseEnter={() => setActiveDropdown(item.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.dropdown ? (
                    <div className="flex items-center">
                      <a
                        href={getHref(item.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigate(item.id);
                        }}
                        className={`flex items-center text-[13px] xl:text-[14px] 2xl:text-[15px] font-semibold py-2 transition-colors whitespace-nowrap ${
                          isItemActive(item) || activeDropdown === item.id ? 'text-[#0D9488]' : 'text-[#12355B] hover:text-[#0D9488]'
                        }`}
                      >
                        {language === 'gu' ? (NAV_TRANSLATIONS[item.label] || item.label) : item.label}
                        <ChevronDown className={`ml-1 h-3.5 w-3.5 transition-transform duration-200 ${activeDropdown === item.id ? 'rotate-180' : ''}`} />
                      </a>
                    </div>
                  ) : (
                    <a
                      href={getHref(item.id)}
                      onClick={(e) => {
                        if (item.id === 'academy' || item.id === 'blogs') {
                          return; // Native browser navigation to /blogs/
                        }
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      className={`flex items-center text-[13px] xl:text-[14px] 2xl:text-[15px] font-semibold py-2 transition-colors whitespace-nowrap ${
                        isItemActive(item) || activeDropdown === item.id ? 'text-[#0D9488]' : 'text-[#12355B] hover:text-[#0D9488]'
                      }`}
                    >
                      {language === 'gu' ? (NAV_TRANSLATIONS[item.label] || item.label) : item.label}
                    </a>
                  )}

                  {/* Dropdown Menu - Always in the DOM for search engines and AI crawlers, hidden via CSS when closed */}
                  {item.dropdown && (
                    <div
                      className={`absolute top-full left-0 mt-0 pt-2 w-64 z-50 pointer-events-auto transition-all duration-200 ${
                        activeDropdown === item.id
                          ? 'block opacity-100 visible'
                          : 'hidden lg:group-hover:block lg:group-hover:opacity-100'
                      }`}
                    >
                      <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden flex flex-col py-2">
                        {item.dropdown.map((dropItem) => (
                          <a
                            key={dropItem.id}
                            href={getHref(dropItem.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavigate(dropItem.id);
                            }}
                            className={`block w-full text-left px-5 py-2.5 text-[14px] transition-colors ${
                              language === 'gu'
                                ? 'font-semibold text-[#0B1E36] hover:bg-slate-50 hover:text-[#0D9488]'
                                : 'font-medium text-[#12355B] hover:bg-slate-50 hover:text-[#0D9488]'
                            }`}
                          >
                            {language === 'gu' ? (NAV_TRANSLATIONS[dropItem.label] || dropItem.label) : dropItem.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side CTA (Desktop) */}
            <div className="hidden lg:flex items-center shrink-0">
              <button
                id="navbar-cta-appointment"
                onClick={() => {
                  trackAppointmentCTAClick('Free Consultation Button', 'Navbar Header');
                  openAppointmentModal();
                }}
                className="flex items-center text-[13px] xl:text-[14px] font-bold text-white bg-gradient-to-r from-[#0D9488] to-[#0ea5e9] hover:from-[#0F766E] hover:to-[#0284c7] px-5 py-2.5 rounded-xl shadow-[0_4px_14px_0_rgba(13,148,136,0.25)] cursor-pointer hover:shadow-lg transition-all duration-300 transform active:scale-95"
              >
                <Calendar className="h-4 w-4 mr-2" />
                {language === 'gu' ? 'ફ્રી પુછપરછ' : 'Free Consultation'}
              </button>
            </div>

            {/* Mobile Menu Burger & Language Toggle */}
            <div className="lg:hidden flex items-center space-x-3">
              <div id="mobile-language-toggle" className="inline-flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
                <button 
                  onClick={() => setLanguage('gu')} 
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition-all ${language === 'gu' ? 'bg-white text-[#0D9488] shadow-sm' : 'text-slate-700 hover:text-[#0D9488]'}`}
                >
                  ગુજરાતી
                </button>
                <button 
                  onClick={() => setLanguage('en')} 
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition-all ${language === 'en' ? 'bg-white text-[#0D9488] shadow-sm' : 'text-slate-700 hover:text-[#0D9488]'}`}
                >
                  EN
                </button>
              </div>

              <button
                id="mobile-menu-burger"
                aria-label="Open Navigation Menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 sm:p-2 rounded-xl text-[#12355B] hover:bg-gray-100 focus:outline-none"
              >
                {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>
 
      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl overflow-y-auto z-40 border-t border-gray-100 max-h-[calc(100vh-120px)]"
          >
            <div className="px-4 py-4 pb-24 space-y-1">
              {menuItems.map((item) => (
                <div key={item.id} className="border-b border-gray-50 last:border-0">
                  <div className="flex items-center justify-between px-2 py-3 rounded-xl transition-all">
                    {item.dropdown ? (
                      <div className="flex items-center flex-grow">
                        <a
                          href={getHref(item.id)}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigate(item.id);
                          }}
                          className={`flex-grow text-left text-[15px] font-bold ${
                            isItemActive(item) ? 'text-[#0D9488]' : 'text-[#12355B]'
                          }`}
                        >
                          {language === 'gu' ? (NAV_TRANSLATIONS[item.label] || item.label) : item.label}
                        </a>
                      </div>
                    ) : (
                      <a
                        href={getHref(item.id)}
                        onClick={(e) => {
                          if (item.id === 'academy' || item.id === 'blogs') {
                            return; // Native browser navigation to /blogs/
                          }
                          e.preventDefault();
                          handleNavigate(item.id);
                        }}
                        className={`flex-grow text-left text-[15px] font-bold ${
                          isItemActive(item) ? 'text-[#0D9488]' : 'text-[#12355B]'
                        }`}
                      >
                        {language === 'gu' ? (NAV_TRANSLATIONS[item.label] || item.label) : item.label}
                      </a>
                    )}
                    {item.dropdown && (
                      <button 
                        type="button"
                        aria-label="Toggle submenu"
                        onClick={() => toggleMobileDropdown(item.id)}
                        className="p-2 text-[#12355B] bg-slate-50 rounded-lg cursor-pointer"
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileExpanded === item.id ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  
                  {/* Mobile Dropdown Items - in DOM, toggled via CSS */}
                  {item.dropdown && (
                    <div className={`overflow-hidden bg-slate-50 rounded-xl mb-2 ${mobileExpanded === item.id ? 'block' : 'hidden'}`}>
                      <div className="py-2 flex flex-col">
                        {item.dropdown.map((dropItem) => (
                          <a
                            key={dropItem.id}
                            href={getHref(dropItem.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavigate(dropItem.id);
                            }}
                            className={`block w-full text-left px-6 py-2.5 text-[14px] transition-all ${
                              language === 'gu'
                                ? 'font-semibold text-[#0B1E36] hover:text-[#0D9488]'
                                : 'font-semibold text-slate-600 hover:text-[#0D9488]'
                            }`}
                          >
                            {language === 'gu' ? (NAV_TRANSLATIONS[dropItem.label] || dropItem.label) : dropItem.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-6 mt-2 pb-6 space-y-4">
                <div className="pt-4 flex flex-col items-center justify-center space-y-2 border-t border-gray-100">
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Select Language / ભાષા પસંદ કરો</span>
                  <div className="inline-flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200 w-full max-w-xs">
                    <button 
                      onClick={() => setLanguage('gu')} 
                      className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold transition-all ${language === 'gu' ? 'bg-white text-[#0D9488] shadow-md' : 'text-slate-700 hover:text-[#0D9488]'}`}
                    >
                      ગુજરાતી (Default)
                    </button>
                    <button 
                      onClick={() => setLanguage('en')} 
                      className={`flex-1 text-center py-2.5 rounded-lg text-xs font-bold transition-all ${language === 'en' ? 'bg-white text-[#0D9488] shadow-md' : 'text-slate-700 hover:text-[#0D9488]'}`}
                    >
                      English
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => {
                    trackAppointmentCTAClick('Free Consultation Button', 'Navbar Mobile Drawer');
                    setIsOpen(false);
                    openAppointmentModal();
                  }}
                  className="flex items-center justify-center w-full bg-gradient-to-r from-[#0D9488] to-[#0ea5e9] py-3.5 rounded-xl font-bold text-white transition shadow-md"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  {language === 'gu' ? 'ફ્રી પુછપરછ' : 'Free Consultation'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
