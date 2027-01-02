/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Search, 
  Tag, 
  ChevronRight, 
  Star, 
  CheckCircle, 
  MessageSquare, 
  Phone, 
  Shield, 
  Activity,
  Heart,
  BookOpen,
  Award,
  Users,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { useSEO } from '../utils/seo';
import { getWhatsAppUrl } from '../utils/contactData';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'wisdom-tooth-removal-rajkot-guide',
    title: 'Wisdom Tooth Removal in Rajkot: Painless Extraction, Cost, Recovery & Diet Guide',
    excerpt: 'Complete patient guide to painless wisdom tooth removal in Rajkot by Dr. Vipul Patel (MDS Oral Surgery). Learn step-by-step piezo extraction, exact clinic costs (₹2,000 onwards), day-by-day recovery, and diet tips.',
    date: '2 January 2027',
    readingTime: '8 min read',
    category: 'Oral Surgery',
    image: '/wisdom-tooth-removal-in-rajkot.webp',
    imageAlt: 'Painless wisdom tooth removal and extraction surgery in Rajkot at Patel Dental Hospital',
    seoTitle: 'Wisdom Tooth Removal in Rajkot | Painless Extraction Cost & Recovery | Patel Dental Hospital',
    metaDescription: 'Expert wisdom tooth removal in Rajkot by Dr. Vipul Patel (MDS Oral Surgery). Painless piezo surgery, ₹2,000 onwards, 3-day recovery. Free consult. Book now!',
    primaryKeyword: 'wisdom tooth removal in Rajkot',
    secondaryKeywords: ['wisdom tooth extraction cost Rajkot', 'painless wisdom tooth surgery Rajkot', 'impacted wisdom tooth Rajkot', 'Dr Vipul Patel oral surgeon Rajkot']
  },

  {
    id: 'root-canal-treatment-in-rajkot-guide',
    title: 'Root Canal Treatment in Rajkot: Step-by-Step Process, Recovery & FAQs',
    excerpt: 'A complete patient guide to root canal treatment in Rajkot. Understand causes, step-by-step RCT procedure, pain management, recovery timeline, and costs.',
    date: '17 December 2026',
    readingTime: '6 min read',
    category: 'Dental Care',
    image: '/root-canal-treatment-in-rajkot-guide.webp',
    imageAlt: 'Root canal treatment in Rajkot step by step process and recovery guide by Patel Dental Hospital',
    seoTitle: 'Root Canal Treatment in Rajkot: Step-by-Step Process, Recovery & FAQs',
    metaDescription: 'A complete patient guide to root canal treatment in Rajkot. Understand causes, step-by-step RCT procedure, pain management, recovery timeline, and costs.',
    primaryKeyword: 'root canal treatment rajkot',
    secondaryKeywords: ['root canal in Rajkot', 'RCT cost Rajkot', 'painless root canal Rajkot', 'endodontist in Rajkot']
  },
  {
    id: 'aligners-treatment-process-timeline-guide',
    title: 'Aligners Treatment in Rajkot: Process, Timeline, Cost & Care Guide',
    excerpt: 'Thinking about dental aligners treatment in Rajkot? Learn about the process, timeline, clear aligners vs braces comparison, starting costs, and FAQs.',
    date: '16 December 2026',
    readingTime: '6 min read',
    category: 'Orthodontics',
    image: '/aligners-treatment-process-timeline-guide.webp',
    imageAlt: 'Dental aligners treatment in Rajkot process timeline and care guide at Patel Dental Hospital',
    seoTitle: 'Aligners Treatment in Rajkot: Process, Timeline, Cost & Care Guide',
    metaDescription: 'Thinking about dental aligners treatment in Rajkot? Learn about the process, timeline, clear aligners vs braces comparison, starting costs, and FAQs.',
    primaryKeyword: 'dental aligners treatment',
    secondaryKeywords: ['invisible aligners in Rajkot', 'clear aligners Rajkot', 'aligners cost Rajkot', 'teeth aligners process']
  },
  {
    id: 'choose-dentist-in-rajkot',
    title: 'How to Choose a Dentist in Rajkot: 7 Questions to Ask Before Visiting',
    excerpt: 'Looking for the right dentist in Rajkot? Here are 7 essential questions to ask, credentials to verify, and red flags to watch out for before your visit.',
    date: '16 December 2026',
    readingTime: '5 min read',
    category: 'Dental Care',
    image: '/choose-dentist-in-rajkot.webp',
    imageAlt: 'Guide on how to choose the right dentist in Rajkot by Patel Dental Hospital',
    seoTitle: 'How to Choose a Dentist in Rajkot: 7 Questions to Ask Before Visiting',
    metaDescription: 'Looking for the right dentist in Rajkot? Here are 7 essential questions to ask, credentials to verify, and red flags to watch out for before your visit.',
    primaryKeyword: 'dentist in rajkot',
    secondaryKeywords: ['best dentist in Rajkot', 'dental clinic in Rajkot', 'dental hospital in Rajkot', 'choose dentist Rajkot']
  },
  {
    id: 'dental-implant-cost-in-rajkot',
    title: 'Dental Implant Cost in Rajkot: What Factors Affect the Price?',
    excerpt: 'Looking for dental implant cost in Rajkot? Learn what affects implant pricing, types of implants, and how to choose the right option at Patel Dental Hospital.',
    date: '15 April 2026',
    readingTime: '6 min read',
    category: 'Dental Implants',
    image: '/dental-implant-cost-in-rajkot.webp',
    imageAlt: 'Dental implant cost in Rajkot pricing factors and treatment guide at Patel Dental Hospital',
    seoTitle: 'Dental Implant Cost in Rajkot: What Factors Affect the Price?',
    metaDescription: 'Looking for dental implant cost in Rajkot? Learn what affects implant pricing, types of implants, and how to choose the right option at Patel Dental Hospital.',
    primaryKeyword: 'dental implant cost in Rajkot',
    secondaryKeywords: ['dental implants in Rajkot', 'implant cost Rajkot', 'single tooth implant cost', 'full mouth implant cost Rajkot']
  },
  {
    id: 'dental-implants-rajkot',
    title: 'Dental Implants in Rajkot: Complete Guide to Treatment, Benefits & Cost',
    excerpt: 'Read our comprehensive dental implants treatment guide: cost, process, and benefits at Patel Dental Hospital in Rajkot.',
    date: '8 August 2026',
    readingTime: '6 min read',
    category: 'Dental Implants',
    image: '/dental-implant-in-rajkot.jpg',
    imageAlt: 'Before after dental implants treatment at Patel Dental Hospital in Rajkot',
    seoTitle: 'Dental Implants in Rajkot: Cost, Procedure & Benefits',
    metaDescription: 'Learn what dental implants are, the treatment stages, benefits and factors that affect cost in Rajkot, in a simple guide from Patel Dental Hospital.',
    primaryKeyword: 'Dental Implants in Rajkot',
    secondaryKeywords: ['best dental clinic in Rajkot', 'dental implant treatment', 'dental implant cost in Rajkot', 'implant specialist dentist Rajkot']
  },
  {
    id: 'braces-vs-clear-aligners',
    title: 'The Path to a Perfect Smile: Braces vs Clear Aligners',
    excerpt: 'Compare traditional braces and clear aligners, including benefits, treatment differences, comfort, appearance, and orthodontic cost in Rajkot.',
    date: '1 August 2026',
    readingTime: '5 min read',
    category: 'Orthodontics',
    image: '/clear-aligner-in-rajkot.jpg',
    imageAlt: 'Invisible clear aligners vs traditional metal braces treatment at Patel Dental Hospital in Rajkot',
    seoTitle: 'Braces vs Clear Aligners: Cost & Results in Rajkot',
    metaDescription: 'Wondering about braces vs clear aligners? Read our comprehensive comparison guide on orthodontic treatment cost, benefits, and invisible aligners in Rajkot.',
    primaryKeyword: 'Braces vs Clear Aligners',
    secondaryKeywords: ['braces treatment in Rajkot', 'clear aligners Rajkot', 'invisible aligners Rajkot', 'best dentist in Rajkot']
  },
  {
    id: 'maintain-white-teeth-after-whitening',
    title: '5 Vital Habits for Maintaining Pearly White Teeth Post-Whitening',
    excerpt: 'Discover 5 dentist-approved daily habits to maintain whiter, healthier teeth after professional teeth whitening treatment at Patel Dental Hospital Rajkot.',
    date: '25 July 2026',
    readingTime: '4 min read',
    category: 'Cosmetic Dentistry',
    image: '/white-teeth-in-rajkot.jpg',
    imageAlt: 'White teeth scaling and teeth whitening aftercare guide by cosmetic dentist in Rajkot, Patel Dental Hospital',
    seoTitle: 'How to Maintain White Teeth After Teeth Whitening in Rajkot',
    metaDescription: 'Discover 5 dentist-approved daily habits to maintain whiter, healthier teeth after professional teeth whitening treatment at Patel Dental Hospital Rajkot.',
    primaryKeyword: 'maintain white teeth after whitening',
    secondaryKeywords: ['teeth whitening in Rajkot', 'teeth whitening aftercare', 'professional teeth whitening', 'dental treatment in Rajkot']
  }
];

interface BlogsProps {
  openAppointmentModal: (preselectedTreatment?: string) => void;
  setCurrentPage: (page: any) => void;
  currentPage?: string;
}

export default function Blogs({ openAppointmentModal, setCurrentPage, currentPage }: BlogsProps) {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(() => {
    if (currentPage && currentPage.startsWith('blog/')) {
      const postId = currentPage.substring('blog/'.length);
      if (BLOG_POSTS.some(p => p.id === postId)) {
        return postId;
      }
    }
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.includes('/blog/')) {
        const parts = path.split('/blog/');
        if (parts[1]) {
          const postId = parts[1].replace('/', '');
          if (BLOG_POSTS.some(p => p.id === postId)) {
            return postId;
          }
        }
      }
    }
    return null;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const selectedPost = BLOG_POSTS.find(p => p.id === selectedPostId);
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://pdhrajkot.com';

  useSEO({
    title: selectedPost 
      ? `${selectedPost.seoTitle} | Patel Dental Hospital`
      : 'Dental Health Blog & Articles | Patel Dental Hospital',
    description: selectedPost
      ? selectedPost.metaDescription
      : 'Read dental care tips and articles on implants, braces, aligners, whitening and oral hygiene from Patel Dental Hospital, Rajkot.',
    keywords: selectedPost
      ? `${selectedPost.primaryKeyword}, ${selectedPost.secondaryKeywords.join(', ')}`
      : 'Dental Implants Rajkot, Dental Blog Rajkot, Patel Dental Hospital Blog, Best Implant Dentist Rajkot, Dentist Blog Gujarat',
    canonicalUrl: selectedPost
      ? `https://pdhrajkot.com/en/blog/${selectedPost.id}/`
      : `https://pdhrajkot.com/en/blogs/`,
    ogTitle: selectedPost ? selectedPost.seoTitle : undefined,
    ogDescription: selectedPost ? selectedPost.metaDescription : undefined,
    ogImage: selectedPost ? selectedPost.image : undefined,
    ogType: selectedPost ? 'article' : 'website',
    schema: selectedPost ? {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://pdhrajkot.com/en/blog/${selectedPost.id}/`
      },
      "headline": selectedPost.title,
      "description": selectedPost.metaDescription,
      "image": `${origin}${selectedPost.image}`,
      "datePublished": selectedPost.id === 'wisdom-tooth-removal-rajkot-guide' ? '2027-01-02' : selectedPost.id === 'root-canal-treatment-in-rajkot-guide' ? '2026-12-17' : selectedPost.id === 'aligners-treatment-process-timeline-guide' ? '2026-12-16' : selectedPost.id === 'choose-dentist-in-rajkot' ? '2026-12-16' : selectedPost.id === 'dental-implant-cost-in-rajkot' ? '2026-12-15' : selectedPost.id === 'dental-implants-rajkot' ? '2026-08-08' : selectedPost.id === 'braces-vs-clear-aligners' ? '2026-08-01' : '2026-07-25',
      "dateModified": selectedPost.id === 'wisdom-tooth-removal-rajkot-guide' ? '2027-01-02' : selectedPost.id === 'root-canal-treatment-in-rajkot-guide' ? '2026-12-17' : selectedPost.id === 'aligners-treatment-process-timeline-guide' ? '2026-12-16' : selectedPost.id === 'choose-dentist-in-rajkot' ? '2026-12-16' : selectedPost.id === 'dental-implant-cost-in-rajkot' ? '2026-12-15' : selectedPost.id === 'dental-implants-rajkot' ? '2026-08-08' : selectedPost.id === 'braces-vs-clear-aligners' ? '2026-08-01' : '2026-07-25',
      "author": {
        "@type": "Organization",
        "name": "Patel Dental Hospital",
        "url": "https://pdhrajkot.com/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Patel Dental Hospital",
        "logo": {
          "@type": "ImageObject",
          "url": `${origin}/logo-3d-full-name-white-3-1.png`
        }
      }
    } : undefined
  });

  // Handle URL hash sync on load and back button
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('blog/')) {
        const postId = hash.substring('blog/'.length);
        if (BLOG_POSTS.some(p => p.id === postId)) {
          setSelectedPostId(postId);
          return;
        }
      } else if (hash === 'blogs') {
        setSelectedPostId(null);
      }
    };

    window.addEventListener('hashchange', handleHash);
    if (window.location.hash.replace('#', '').startsWith('blog/')) { handleHash(); }

    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Sync selectedPostId from currentPage prop on popstate/navigation
  useEffect(() => {
    if (currentPage && currentPage.startsWith('blog/')) {
      const postId = currentPage.substring('blog/'.length);
      if (BLOG_POSTS.some(p => p.id === postId)) {
        setSelectedPostId(postId);
        return;
      }
    } else if (currentPage === 'blogs' || currentPage === 'academy') {
      setSelectedPostId(null);
    }
  }, [currentPage]);

  const handlePostClick = (postId: string) => {
    setSelectedPostId(postId);
    const path = `/en/blog/${postId}/`;
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    if (setCurrentPage) {
      setCurrentPage(`blog/${postId}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToList = () => {
    setSelectedPostId(null);
    const path = '/en/blogs/';
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    if (setCurrentPage) {
      setCurrentPage('blogs');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const categories = ['All', 'Dental Care', 'Dental Implants', 'Orthodontics', 'Cosmetic Dentistry'];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Render Single Blog Post Detail: Dental Implants Guide
  const renderDetailView = () => {
    if (selectedPostId === 'wisdom-tooth-removal-rajkot-guide') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Oral Surgery &amp; Impaction
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              Wisdom Tooth Removal in Rajkot: Painless Extraction, Cost, Recovery &amp; Diet Guide
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 2 January 2027
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 8 min read
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5 text-[#0D9488]">
                <Award className="h-4 w-4" /> By Dr. Vipul Patel (M.D.S. Oral &amp; Maxillofacial Surgeon)
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img
              src="/wisdom-tooth-removal-in-rajkot.webp"
              alt="Painless wisdom tooth removal and extraction surgery in Rajkot at Patel Dental Hospital"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quick Direct Answer Summary Box (AEO Featured Snippet Target) */}
          <div className="bg-gradient-to-br from-teal-50/80 to-blue-50/50 border border-teal-200/70 rounded-2xl p-5 sm:p-6 mb-10 text-slate-800">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <h3 className="font-sans font-black text-[#081C3A] text-base sm:text-lg">
                  Quick Answer: Wisdom Tooth Removal in Rajkot
                </h3>
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-700">
                  Wisdom tooth removal in Rajkot at <strong>Patel Dental Hospital</strong> is performed painlessly by <strong>Dr. Vipul Patel (M.D.S. Oral &amp; Maxillofacial Surgeon)</strong> using 3D CBCT digital nerve mapping and ultrasonic Piezosurgery. The procedure takes 20&ndash;30 minutes, clinic pricing starts at <strong>₹2,000</strong> for simple extractions and <strong>₹3,500</strong> for surgical impactions, with complete recovery in 3 to 5 days. Free consultations are available at Amin Marg and Gayatrinagar branches.
                </p>
              </div>
            </div>
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#what-is-wisdom-tooth" className="hover:underline flex items-center gap-1">1. What Are Wisdom Teeth &amp; Why Do They Hurt? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#signs-symptoms" className="hover:underline flex items-center gap-1">2. Signs You Need Wisdom Tooth Removal <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#piezo-technology" className="hover:underline flex items-center gap-1">3. Painless Piezosurgery &amp; 3D CBCT Tech <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#step-by-step" className="hover:underline flex items-center gap-1">4. Step-by-Step Surgical Extraction Process <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#cost-rajkot" className="hover:underline flex items-center gap-1">5. Wisdom Tooth Removal Cost in Rajkot <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#recovery-timeline" className="hover:underline flex items-center gap-1">6. Day-by-Day Recovery Timeline <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#diet-guide" className="hover:underline flex items-center gap-1">7. Post-Extraction Diet: Foods to Eat &amp; Avoid <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#prevent-dry-socket" className="hover:underline flex items-center gap-1">8. Preventing Dry Socket Complications <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-dr-vipul-patel" className="hover:underline flex items-center gap-1">9. Why Choose Dr. Vipul Patel in Rajkot <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">10. Frequently Asked Questions (FAQs) <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Post Content */}
          <div className="space-y-10 text-slate-700 leading-relaxed font-normal text-sm sm:text-base">

            {/* Section 1 */}
            <section id="what-is-wisdom-tooth" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                1. What Are Wisdom Teeth and Why Do They Cause Severe Pain?
              </h2>
              <p>
                Wisdom teeth, clinically referred to as <strong>third molars</strong>, are the last set of permanent adult teeth to erupt at the very back of the mouth, usually appearing between ages <strong>17 and 25</strong>. Because modern human jaws are smaller than our ancestors', there is frequently insufficient space along the dental arch for these final molars to emerge naturally in proper alignment.
              </p>
              <p>
                When a wisdom tooth lacks room to grow, it becomes <strong>impacted</strong>&mdash;trapped beneath the gum tissue, locked in jawbone, or growing horizontally into the neighboring second molar. This obstruction triggers chronic gum inflammation (<em>pericoronitis</em>), deep bacterial accumulation, severe radiating jaw pain, and destruction of neighboring healthy bone.
              </p>
            </section>

            {/* Section 2 */}
            <section id="signs-symptoms" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                2. Key Symptoms Indicating You Need Wisdom Tooth Removal
              </h2>
              <p>
                Leaving an infected or impacted wisdom tooth untreated can lead to cyst formation, bone loss, and severe crowding across your dental arch. Consult an oral surgeon if you experience any of the following symptoms:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <AlertCircle className="h-4 w-4 text-amber-600" /> Throbbing Jaw Pain &amp; Headaches
                  </div>
                  <p className="text-xs text-slate-600">Constant ache in the back of the jaw radiating to ears, temple, and neck, especially when chewing or biting.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <Activity className="h-4 w-4 text-red-600" /> Swollen, Bleeding Gum Flaps
                  </div>
                  <p className="text-xs text-slate-600">Pericoronitis infection where food particles and plaque get trapped underneath the gum flap over the tooth.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <Shield className="h-4 w-4 text-[#0D9488]" /> Difficulty Opening Mouth (Trismus)
                  </div>
                  <p className="text-xs text-slate-600">Stiffness and muscle spasms in the masticatory muscles, making normal chewing and yawning painful.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <Heart className="h-4 w-4 text-purple-600" /> Bad Breath &amp; Unpleasant Taste
                  </div>
                  <p className="text-xs text-slate-600">Persistent halitosis and foul discharge caused by anaerobic bacteria stagnating around the partially erupted molar.</p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="piezo-technology" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                3. Advanced Ultrasonic Piezosurgery &amp; 3D CBCT Imaging in Rajkot
              </h2>
              <p>
                Historically, surgical wisdom tooth extractions relied on mechanical rotary drills, which produced heat, bone trauma, and increased post-operative facial swelling. At <strong>Patel Dental Hospital</strong>, our oral surgery department led by Dr. Vipul Patel utilizes cutting-edge <strong>ultrasonic Piezosurgery</strong> and <strong>high-definition 3D CBCT digital radiography</strong>.
              </p>
              <div className="p-5 rounded-2xl bg-teal-50/60 border border-teal-100 space-y-3">
                <h3 className="font-sans font-bold text-[#081C3A] text-sm sm:text-base">Why Piezosurgery Is Superior for Wisdom Tooth Extraction:</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span><strong>Micro-metric Selective Cutting:</strong> Ultrasonic micro-vibrations cut hard mineralized bone while remaining 100% gentle to adjacent soft tissues, blood vessels, and nerves.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span><strong>Nerve Protection:</strong> 3D CBCT scans accurately locate the Inferior Alveolar Nerve canal, eliminating risks of nerve paresthesia or lower lip numbness.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span><strong>Minimal Post-Op Swelling &amp; Bleeding:</strong> Cavitation effect keeps the surgical field clean, bloodless, and reduces post-surgical swelling by over 60%.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section id="step-by-step" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                4. The 5-Step Painless Wisdom Tooth Extraction Procedure
              </h2>
              <p>
                Our standardized surgical protocol guarantees maximum patient comfort from start to finish:
              </p>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 1: 3D CBCT Diagnostics &amp; Nerve Mapping</h3>
                  <p className="text-xs sm:text-sm text-slate-600">A high-resolution 3D dental scan determines exact root curvature, bone density, and distance from vital anatomic structures.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 2: Profound Local Anesthesia / Sedation</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Advanced computerized local anesthesia ensures the entire jaw quadrant is completely numb. Nitrous oxide conscious sedation is available for nervous patients.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 3: Atraumatic Piezo Bone Access</h3>
                  <p className="text-xs sm:text-sm text-slate-600">A tiny, precise incision is made in the gum. Ultrasonic tips gently free the tooth from surrounding bone without pressure or jarring vibration.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 4: Micro-Sectioning &amp; Smooth Delivery</h3>
                  <p className="text-xs sm:text-sm text-slate-600">If the tooth is locked horizontally, it is sectioned into smaller fragments and removed gently piece by piece, preserving jawbone structure.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 5: Socket Cleansing &amp; Resorbable Sutures</h3>
                  <p className="text-xs sm:text-sm text-slate-600">The extraction socket is irrigated with sterile saline, treated with PRF (Platelet-Rich Fibrin) when indicated, and secured with soft resorbable stitches.</p>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section id="cost-rajkot" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                5. Wisdom Tooth Removal Cost in Rajkot (2027 Clinic Pricing)
              </h2>
              <p>
                At Patel Dental Hospital, we believe in 100% upfront and transparent pricing with no hidden charges. Wisdom tooth extraction fees depend on whether the tooth is fully erupted, partially impacted in soft tissue, or deeply locked in bone:
              </p>
              
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#081C3A] text-white">
                    <tr>
                      <th className="p-3.5 sm:p-4 font-bold">Procedure Type</th>
                      <th className="p-3.5 sm:p-4 font-bold">Complexity / Case Type</th>
                      <th className="p-3.5 sm:p-4 font-bold text-right">Patel Dental Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">Initial Specialist Consultation</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Oral examination &amp; clinical evaluation</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">FREE</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">Digital OPG / Diagnostic X-Ray</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Full-mouth panoramic digital X-ray</td>
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A] text-right">₹500</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">Simple Wisdom Tooth Extraction</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Fully erupted tooth, straight roots</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹2,000 onwards</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">Surgical Extraction (Impacted)</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Soft tissue or partial bone impaction</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹3,500 onwards</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">Complex Impaction / Piezo-Assisted</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Horizontal or deep angular bone impaction</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹5,000 onwards</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">All 4 Wisdom Teeth (Single Sitting)</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Full mouth extraction package with sedation</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹10,000 onwards</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">Daycare General Anaesthesia</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">Full sedation with MD anaesthetist</td>
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A] text-right">₹25,000 onwards</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 italic">
                * Note: Exact pricing is determined after 3D CBCT / OPG evaluation based on root curvature and proximity to the alveolar nerve.
              </p>
            </section>

            {/* Section 6 */}
            <section id="recovery-timeline" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                6. Day-by-Day Wisdom Tooth Removal Recovery Timeline
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 space-y-1.5">
                  <div className="font-bold text-[#081C3A] text-sm sm:text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-xs font-black flex items-center justify-center">1</span>
                    Day 1 (First 24 Hours): Blood Clot Formation &amp; Rest
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 pl-8 list-disc">
                    <li>Bite firmly on the sterile gauze pad for 45 minutes to stabilize the blood clot.</li>
                    <li>Apply cold ice packs to your external cheek in 15-minute intervals to minimize swelling.</li>
                    <li><strong>Strictly DO NOT spit, rinse vigorously, smoke, or drink through a straw.</strong></li>
                    <li>Rest with your head elevated on 2 pillows.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-[#081C3A] text-sm sm:text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-600 text-white text-xs font-black flex items-center justify-center">2</span>
                    Day 2 &ndash; 3: Peak Swelling Management &amp; Gentle Rinsing
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 pl-8 list-disc">
                    <li>Facial swelling peaks around 48 hours, which is completely natural.</li>
                    <li>Begin gentle warm salt-water rinses (1/2 tsp salt in warm water) after meals.</li>
                    <li>Continue soft diet (khichdi, curd, lukewarm soup) and take prescribed antibiotics/analgesics.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-[#081C3A] text-sm sm:text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-600 text-white text-xs font-black flex items-center justify-center">3</span>
                    Day 4 &ndash; 7: Complete Healing &amp; Normal Routine Resumption
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 pl-8 list-disc">
                    <li>Swelling and stiffness completely resolve. Normal jaw opening returns.</li>
                    <li>Resorbable sutures dissolve on their own. Regular solid food can be reintroduced gradually.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="diet-guide" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                7. Post-Surgery Diet Guide: What to Eat &amp; What to Avoid
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
                  <h3 className="font-bold text-emerald-900 text-sm sm:text-base flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-600" /> Foods to Eat (Safe &amp; Healing)
                  </h3>
                  <ul className="text-xs sm:text-sm text-emerald-800 space-y-1.5 list-disc pl-5">
                    <li>Plain ice cream (no nuts or cones)</li>
                    <li>Cold yogurt, dahi, and chaas (buttermilk)</li>
                    <li>Lukewarm soups &amp; broths (smooth, not hot)</li>
                    <li>Soft khichdi, dalia, and curd rice</li>
                    <li>Mashed bananas, applesauce, and mashed potatoes</li>
                    <li>Fruit smoothies eaten with a spoon (NO straw)</li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-3">
                  <h3 className="font-bold text-rose-900 text-sm sm:text-base flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-rose-600" /> Foods &amp; Habits to Avoid
                  </h3>
                  <ul className="text-xs sm:text-sm text-rose-800 space-y-1.5 list-disc pl-5">
                    <li><strong>Drinking with straws:</strong> Suction dislodges clot!</li>
                    <li>Hot, boiling spicy curries &amp; fried snacks</li>
                    <li>Hard foods (farsan, chips, peanuts, popcorn)</li>
                    <li>Seeded fruits (berries, tomatoes) that lodge in sockets</li>
                    <li>Smoking, gutkha, pan masala, and alcohol</li>
                    <li>Carbonated sodas &amp; fizzy drinks</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section id="prevent-dry-socket" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                8. How to Prevent Dry Socket (Alveolar Osteitis)
              </h2>
              <p>
                A <strong>dry socket</strong> occurs when the protective blood clot inside the extraction site is prematurely dislodged or dissolved, exposing raw bone and nerve endings to air and food. It typically manifests on Day 3 or 4 with severe radiating pain and a foul taste.
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm">
                <p className="font-bold text-[#081C3A]">Golden Rules to Avoid Dry Socket:</p>
                <p>1. Never create oral suction: do not use straws, do not spit forcefully, and avoid tobacco smoking for at least 72 hours.</p>
                <p>2. Keep the area clean with gentle salt water bathing (do not swish aggressively).</p>
                <p>3. If you experience severe throbbing pain on day 3, visit Patel Dental Hospital immediately for a soothing medicated dressing.</p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="why-dr-vipul-patel" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                9. Why Choose Dr. Vipul Patel &amp; Patel Dental Hospital in Rajkot?
              </h2>
              <p>
                Wisdom tooth removal requires the precision of a qualified <strong>Oral &amp; Maxillofacial Surgeon</strong> to prevent nerve injury and structural bone damage:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">Surgeon with 14+ Years Experience</h4>
                  <p className="text-xs text-slate-600">Dr. Vipul Patel (M.D.S., Master of Implantology USA) has successfully treated over 45,000+ happy patients since 2012.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">Painless Ultrasonic Technology</h4>
                  <p className="text-xs text-slate-600">State-of-the-art Piezosurgery cuts bone with zero heat generation, ensuring ultra-fast recovery and minimal swelling.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">2 Modern Clinics in Rajkot</h4>
                  <p className="text-xs text-slate-600">Conveniently located at Amin Marg and Gayatrinagar with in-house digital imaging, OPG, and sterile surgical suites.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">569+ 5-Star Patient Reviews</h4>
                  <p className="text-xs text-slate-600">Highest rated dental surgery center in Rajkot (4.9/5 average rating) for transparent pricing and gentle patient care.</p>
                </div>
              </div>
            </section>

            {/* Section 10 */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                10. Frequently Asked Questions (FAQs) About Wisdom Tooth Removal
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q1: Is wisdom tooth extraction painful during the surgery?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">No. With modern local anesthesia and ultrasonic Piezosurgery at Patel Dental Hospital, you will not feel any pain during the procedure, only mild physical pressure.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q2: How much does wisdom tooth removal cost in Rajkot?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">At Patel Dental Hospital, simple extractions start from ₹2,000, surgical extractions for impacted teeth range from ₹3,500 to ₹5,000, and full-mouth (all 4 teeth) packages start from ₹10,000 onwards.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q3: How long does the wisdom tooth removal procedure take?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">A simple extraction takes only 10&ndash;15 minutes. A complex surgical impaction typically takes 25&ndash;35 minutes under expert oral surgery protocols.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q4: Can I have all four wisdom teeth removed in one sitting?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Yes. Removing all four wisdom teeth in a single visit is very common and convenient, as it requires only one recovery period and one course of medications.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q5: When can I return to work or college after wisdom tooth removal?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Most patients resume routine desk work and college activities within 24 to 48 hours. Strenuous sports and gym workouts should be paused for 3&ndash;5 days.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q6: Do I need stitches and when do they come out?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">We generally use dissolvable (resorbable) sutures that dissolve naturally within 7 to 10 days. If non-resorbable sutures are placed, they are removed painlessly in 1 minute after 7 days.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Q7: Is the initial consultation free at Patel Dental Hospital?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Yes! Patel Dental Hospital provides 100% Free Initial Consultations for all dental and oral surgery patients in Rajkot.</p>
                </div>
              </div>
            </section>

            {/* Section 11: Call to Action */}
            <section id="consultation" className="scroll-mt-24 space-y-4 pt-4">
              <div className="bg-gradient-to-br from-[#081C3A] to-[#0D9488] text-white p-6 sm:p-8 rounded-3xl text-center space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase">
                  <Shield className="h-3.5 w-3.5 text-teal-300" /> Painless Oral Surgery in Rajkot
                </span>
                <h3 className="font-sans font-black text-xl sm:text-2xl lg:text-3xl tracking-tight">
                  Suffering from Wisdom Tooth Pain? Get Relief Today!
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                  Book your <strong>Free Consultation</strong> with Dr. Vipul Patel (M.D.S. Oral &amp; Maxillofacial Surgeon) at Amin Marg or Gayatrinagar Branch, Rajkot.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href="tel:+919428224884"
                    className="inline-flex items-center gap-2 bg-white text-[#081C3A] hover:bg-slate-100 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Phone className="h-4 w-4 text-[#0D9488]" /> Call: +91 94282 24884
                  </a>
                  <a
                    href={getWhatsAppUrl('Wisdom Tooth Removal Consultation')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <MessageSquare className="h-4 w-4" /> WhatsApp Us
                  </a>
                </div>
              </div>
            </section>

          </div>
        </article>
      );
    }

    if (selectedPostId === 'root-canal-treatment-in-rajkot-guide') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Dental Care
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              Root Canal Treatment in Rajkot: Step-by-Step Process, Recovery & FAQs
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 17 December 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 6 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/root-canal-treatment-in-rajkot-guide.webp" 
              alt="Root canal treatment in Rajkot step by step process and recovery guide by Patel Dental Hospital" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#what-is-rct" className="hover:underline flex items-center gap-1">2. What Is Root Canal Treatment? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#causes-symptoms" className="hover:underline flex items-center gap-1">3. Causes & Symptoms of Infection <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#step-by-step" className="hover:underline flex items-center gap-1">4. Step-by-Step RCT Procedure <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#timeline" className="hover:underline flex items-center gap-1">5. Treatment Timeline <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#is-it-painful" className="hover:underline flex items-center gap-1">6. Is Root Canal Treatment Painful? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#rct-vs-other" className="hover:underline flex items-center gap-1">7. Root Canal vs Other Options <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#recovery" className="hover:underline flex items-center gap-1">8. Recovery Timeline & Aftercare <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">9. Frequently Asked Questions <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#consultation" className="hover:underline flex items-center gap-1">10. Schedule a Consultation <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <p>
                Many people feel anxious when they hear they need a root canal, but modern endodontic techniques have made the procedure as routine and comfortable as getting a standard filling. In fact, root canal treatment (RCT) is the most effective way to eliminate severe tooth pain, stop infection, and save your natural tooth from extraction.
              </p>
              <p>
                If you are experiencing toothache or have been advised to get root canal treatment in Rajkot, this complete guide explains why RCT is needed, how the procedure works step by step, recovery timelines, and aftercare. You can also explore our specialized <a href="/en/services/root-canal-treatment/" className="text-[#0D9488] font-bold hover:underline">root canal treatment service</a>, protective <a href="/en/services/crowns-bridges/" className="text-[#0D9488] font-bold hover:underline">crowns and bridges</a>, or alternative <a href="/en/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">dental implants</a>.
              </p>
            </section>

            {/* What Is Root Canal Treatment? */}
            <section id="what-is-rct" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                What Is Root Canal Treatment?
              </h2>
              <p>
                Inside every tooth is a hollow canal containing the dental pulp—a soft tissue made up of nerves, blood vessels, and connective tissue. When bacteria reach this inner chamber due to deep cavities, cracks, or trauma, the pulp becomes inflamed and infected.
              </p>
              <p>Root Canal Treatment involves:</p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li>Removing the infected or damaged pulp tissue.</li>
                <li>Disinfecting and cleaning the root canal system.</li>
                <li>Sealing the space with a biocompatible filling material.</li>
                <li>Restoring the tooth with a dental crown to restore strength and chewing function.</li>
              </ul>
            </section>

            {/* Common Causes and Symptoms of Pulp Infection */}
            <section id="causes-symptoms" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Common Causes and Symptoms of Pulp Infection
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#081C3A] font-bold">
                      <th className="p-3.5">Cause / Trigger</th>
                      <th className="p-3.5">Typical Symptoms</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Deep Cavity / Decay</td>
                      <td className="p-3.5">Persistent throbbing toothache, sensitivity to hot and cold</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Cracked or Chipped Tooth</td>
                      <td className="p-3.5">Sharp, sudden pain when chewing or biting down</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Repeated Dental Procedures</td>
                      <td className="p-3.5">Lingering sensitivity or tenderness around the tooth</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Dental Trauma / Injury</td>
                      <td className="p-3.5">Discoloration of the tooth or nerve damage without visible decay</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Advanced Gum Infection</td>
                      <td className="p-3.5">Swollen, tender gums near the tooth root or foul taste</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Step-by-Step Root Canal Treatment Process */}
            <section id="step-by-step" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Step-by-Step Root Canal Treatment Process
              </h2>
              <p>
                At Patel Dental Hospital, root canal procedures are performed using digital diagnostic imaging and precision rotary endodontics for maximum comfort:
              </p>
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 1: Digital Diagnosis &amp; Assessment</h3>
                  <p className="text-xs sm:text-sm text-slate-600">The clinician performs an oral examination and takes digital X-rays (RVG) or 3D scans to evaluate the root anatomy, depth of decay, and bone health around the tooth roots.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 2: Local Anesthesia</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Local anesthesia is gently administered to completely numb the tooth and surrounding area, ensuring you remain comfortable throughout the treatment.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 3: Access Opening</h3>
                  <p className="text-xs sm:text-sm text-slate-600">A small opening is created on the chewing surface of the tooth to access the pulp chamber and root canals.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 4: Cleaning and Shaping</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Using micro-endodontic rotary instruments, the infected nerve tissue is gently removed. Each root canal is carefully shaped and disinfected with antibacterial irrigants to eliminate bacteria.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 5: Canal Sealing (Obturation)</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Once completely disinfected and dried, the canals are filled and hermetically sealed with Gutta-Percha (a biocompatible rubber-like material) and sealer cement to prevent reinfection.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 6: Core Buildup &amp; Crown Placement</h3>
                  <p className="text-xs sm:text-sm text-slate-600">A permanent dental filling seals the access opening. Because a root-canal-treated tooth loses its natural internal hydration, a custom dental crown (ceramic or zirconia) is placed to protect the tooth from fractures and restore full bite strength.</p>
                </div>
              </div>
            </section>

            {/* Root Canal Treatment Timeline */}
            <section id="timeline" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Root Canal Treatment Timeline
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#081C3A] font-bold">
                      <th className="p-3.5">Stage</th>
                      <th className="p-3.5">Typical Duration</th>
                      <th className="p-3.5">What Happens</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Initial Assessment</td>
                      <td className="p-3.5">30–45 Mins</td>
                      <td className="p-3.5">Clinical examination, digital X-rays, and treatment plan</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Root Canal Procedure</td>
                      <td className="p-3.5">1–2 Sittings</td>
                      <td className="p-3.5">Pulp removal, canal cleaning, disinfection, and sealing</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Crown Measurement &amp; Fitting</td>
                      <td className="p-3.5">1–2 Sittings</td>
                      <td className="p-3.5">Digital impression and placement of custom crown</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Initial Healing</td>
                      <td className="p-3.5">2–3 Days</td>
                      <td className="p-3.5">Mild tenderness resolves completely</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Long-Term Protection</td>
                      <td className="p-3.5">Lifetime</td>
                      <td className="p-3.5">Restored tooth functions normally with regular hygiene</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Is Root Canal Treatment Painful? */}
            <section id="is-it-painful" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Is Root Canal Treatment Painful?
              </h2>
              <p>
                A widespread misconception is that root canals are painful. In reality:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li><strong>During the procedure:</strong> Local anesthesia completely numbs the area, meaning you feel no pain during treatment.</li>
                <li><strong>After treatment:</strong> Mild tenderness around the jaw or gums for 1–2 days is normal and easily managed with prescribed routine pain relievers.</li>
              </ul>
              <p className="text-xs text-slate-500 italic">
                The treatment relieves the intense pain caused by tooth infection rather than causing pain.
              </p>
            </section>

            {/* Root Canal vs Other Treatment Options */}
            <section id="rct-vs-other" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Root Canal vs Other Treatment Options
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#081C3A] font-bold">
                      <th className="p-3.5">Treatment Option</th>
                      <th className="p-3.5">When It Is Recommended</th>
                      <th className="p-3.5">Long-Term Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Root Canal Treatment</td>
                      <td className="p-3.5">Infected pulp in a structurally sound tooth</td>
                      <td className="p-3.5">Preserves your natural tooth for decades</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Tooth Extraction</td>
                      <td className="p-3.5">Tooth is severely fractured or non-restorable</td>
                      <td className="p-3.5">Requires replacement via Dental Implant or bridge</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Apicoectomy (Surgical RCT)</td>
                      <td className="p-3.5">Infection persists at root tip after previous RCT</td>
                      <td className="p-3.5">Saves the tooth when standard retreatment is not viable</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 italic">
                Preserving your natural tooth through a root canal is always the preferred and most cost-effective clinical choice whenever possible.
              </p>
            </section>

            {/* Day-by-Day Recovery Timeline and Aftercare Tips */}
            <section id="recovery" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Day-by-Day Recovery Timeline and Aftercare Tips
              </h2>
              <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">What to Expect:</h3>
              <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li><strong>Days 1–2:</strong> Mild soreness or sensitivity when biting. Stick to soft foods and avoid chewing directly on the treated side.</li>
                <li><strong>Days 3–5:</strong> Discomfort subsides significantly; you can resume normal chewing once the permanent crown is placed.</li>
                <li><strong>Week 1 Onward:</strong> Full recovery with no dietary restrictions.</li>
              </ul>
              <h3 className="font-bold text-[#081C3A] text-sm sm:text-base pt-2">Recovery Tips:</h3>
              <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li>Avoid biting hard foods on the treated tooth until the final crown is fitted.</li>
                <li>Maintain gentle brushing and flossing around the treated area.</li>
                <li>Take any prescribed medications as advised by your dentist.</li>
                <li>Attend your scheduled appointment for crown placement.</li>
              </ul>
            </section>

            {/* Frequently Asked Questions (FAQs) */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Frequently Asked Questions (FAQs)
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "Q1. Can a root canal be done in a single sitting?",
                    a: "Yes. Many cases without severe active swelling or anatomical complications can be completed in a single sitting. Severe infections may require two visits with an antibacterial dressing between appointments."
                  },
                  {
                    q: "Q2. Does a root canal make the tooth brittle?",
                    a: "A treated tooth loses its internal blood supply, which can make it more prone to cracking under heavy chewing forces. Placing a high-quality dental crown protects the tooth and restores its full strength."
                  },
                  {
                    q: "Q3. How long does a root-canal-treated tooth last?",
                    a: "With proper oral hygiene, daily flossing, and regular dental check-ups, a root-canal-treated tooth with a well-fitted crown can last a lifetime."
                  },
                  {
                    q: "Q4. What should I do if pain returns months later?",
                    a: "If you experience discomfort long after treatment, visit your dentist promptly. It may indicate a loose filling, crown adjustment issue, or a hidden secondary canal that requires evaluation."
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx + 80;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx + 80)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#081C3A] hover:bg-slate-50 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight className={`h-4 w-4 text-[#0D9488] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/40"
                          >
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Root Canal Care at Patel Dental Hospital, Rajkot */}
            <section id="consultation" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Root Canal Care at Patel Dental Hospital, Rajkot
              </h2>
              <p>
                Serving patients across Rajkot since 2012, Patel Dental Hospital provides modern, comfortable endodontic care led by Dr. Vipul Patel and Dr. Kinjal Patel. You can also browse <a href="/en/services/" className="text-[#0D9488] font-bold hover:underline">all services</a> or contact us via our <a href="/en/contact/" className="text-[#0D9488] font-bold hover:underline">contact page</a>.
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs sm:text-sm text-slate-700">
                <p><strong>Consultation:</strong> Free Consultation</p>
                <p><strong>Gayatri Nagar Branch:</strong> 1st Floor, Rameshwar Complex, Opp. SBI Bank, Jalaram Chowk, Rajkot</p>
                <p><strong>Amin Marg Branch:</strong> 1st Floor, Business Centrum Complex, Pandit Dindayal Upadhyay Road, Rajkot</p>
                <p><strong>Timings:</strong> Monday to Saturday: 9:00 AM – 1:00 PM &amp; 4:00 PM – 8:00 PM (Sunday Closed)</p>
                <p><strong>Appointments / Inquiries:</strong> +91 95103 97046</p>
              </div>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Relieve Tooth Pain and Save Your Natural Tooth
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Book a comfortable root canal consultation with Patel Dental Hospital in Rajkot today.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Single Sitting Root Canal Treatment')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Free Consultation
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to inquire about Root Canal Treatment in Rajkot. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    if (selectedPostId === 'aligners-treatment-process-timeline-guide') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Orthodontics
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              Aligners Treatment in Rajkot: Process, Timeline, Cost & Care Guide
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 16 December 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 6 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/aligners-treatment-process-timeline-guide.webp" 
              alt="Dental aligners treatment in Rajkot process timeline and care guide at Patel Dental Hospital" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#what-are-aligners" className="hover:underline flex items-center gap-1">2. What Are Clear Aligners? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#comparison" className="hover:underline flex items-center gap-1">3. Aligners vs Braces Comparison <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#candidates" className="hover:underline flex items-center gap-1">4. Who Is a Good Candidate? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#process" className="hover:underline flex items-center gap-1">5. Step-by-Step Treatment Process <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#timeline" className="hover:underline flex items-center gap-1">6. Treatment Timeline <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#cost" className="hover:underline flex items-center gap-1">7. Clear Aligners Cost in Rajkot <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#aftercare" className="hover:underline flex items-center gap-1">8. Essential Daily Care Tips <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">9. Frequently Asked Questions <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#consultation" className="hover:underline flex items-center gap-1">10. Schedule a Consultation <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <p>
                Crooked, crowded, or spaced teeth can affect both your smile and your oral health. While traditional braces have long been the conventional option, clear aligners have become one of the most popular orthodontic treatments for patients seeking a discreet, comfortable way to straighten their teeth.
              </p>
              <p>
                If you are considering dental aligners treatment in Rajkot, this comprehensive guide covers the treatment process, timeline, suitability, costs, and daily care essentials. You can also explore our dedicated <a href="/en/services/invisible-aligners/" className="text-[#0D9488] font-bold hover:underline">invisible aligners service</a> or compare options with our <a href="/en/services/braces-treatment/" className="text-[#0D9488] font-bold hover:underline">braces treatment page</a>.
              </p>
            </section>

            {/* What Are Clear Aligners? */}
            <section id="what-are-aligners" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                What Are Clear Aligners?
              </h2>
              <p>
                Clear aligners are custom-made, transparent orthodontic trays made from medical-grade, BPA-free plastic. Designed to fit snugly over your teeth, they apply gentle, continuous pressure to gradually shift teeth into their planned positions without metal brackets or wires.
              </p>
            </section>

            {/* Clear Aligners vs Traditional Braces: Quick Comparison */}
            <section id="comparison" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Clear Aligners vs Traditional Braces: Quick Comparison
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#081C3A] font-bold">
                      <th className="p-3.5">Feature</th>
                      <th className="p-3.5">Clear Aligners</th>
                      <th className="p-3.5">Traditional Metal Braces</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Appearance</td>
                      <td className="p-3.5">Nearly invisible and discreet</td>
                      <td className="p-3.5">Visible metal brackets and wires</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Comfort</td>
                      <td className="p-3.5">Smooth plastic; minimal soft tissue irritation</td>
                      <td className="p-3.5">Brackets may cause cheek or gum irritation</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Dietary Freedom</td>
                      <td className="p-3.5">Removable; no food restrictions</td>
                      <td className="p-3.5">Restrictions on sticky, hard, or crunchy foods</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Oral Hygiene</td>
                      <td className="p-3.5">Easy to brush and floss normally</td>
                      <td className="p-3.5">Requires special brushes and floss threaders</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Clinic Visits</td>
                      <td className="p-3.5">Routine checks every 6–8 weeks</td>
                      <td className="p-3.5">Regular visits for wire tightening and adjustments</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Who Is a Good Candidate for Dental Aligners? */}
            <section id="candidates" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Who Is a Good Candidate for Dental Aligners?
              </h2>
              <p>
                Clear aligners are highly effective for mild to moderate orthodontic corrections:
              </p>
              <div className="space-y-3">
                <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Suitable For:</h3>
                <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                  <li><strong>Mild to Moderate Crowding:</strong> Overlapping teeth that make cleaning difficult.</li>
                  <li><strong>Spacing / Gaps:</strong> Noticeable gaps between front teeth.</li>
                  <li><strong>Mild Overbite or Underbite:</strong> Minor vertical or horizontal bite misalignment.</li>
                  <li><strong>Mild Crossbite:</strong> Certain upper teeth fitting inside the lower teeth.</li>
                  <li><strong>Orthodontic Relapse:</strong> Teeth that have shifted after previous braces treatment.</li>
                </ul>
              </div>
              <div className="space-y-3 pt-2">
                <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">May Require Alternative Orthodontic Treatment:</h3>
                <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                  <li>Severe skeletal jaw discrepancies.</li>
                  <li>Complex tooth rotations or severe vertical movements.</li>
                  <li>Impacted teeth requiring surgical exposure.</li>
                </ul>
              </div>
              <p className="text-xs text-slate-500 italic">
                A clinical examination and digital scan determine whether aligners are the right choice for your specific dental anatomy.
              </p>
            </section>

            {/* The Step-by-Step Aligners Treatment Process */}
            <section id="process" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                The Step-by-Step Aligners Treatment Process
              </h2>
              <p>
                At Patel Dental Hospital, aligner treatment is planned using digital precision:
              </p>
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 1: Initial Assessment &amp; Digital Scanning</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Your orthodontic journey begins with a clinical evaluation. High-resolution digital intraoral scans and X-rays are taken to capture your exact dental structure without messy impression trays.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 2: 3D Digital Treatment Planning</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Specialized 3D software maps out each tooth's movement in micro-increments (typically 0.25 mm per stage). You can view a digital 3D preview of your expected final smile before your aligners are fabricated.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 3: Custom Fabrication</h3>
                  <p className="text-xs sm:text-sm text-slate-600">A series of custom aligner trays are fabricated according to your digital plan. Each set is sequentially numbered.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 4: Active Wear Phase</h3>
                  <p className="text-xs sm:text-sm text-slate-600">You will wear each set of aligners for 20 to 22 hours per day, advancing to the next tray every 1 to 2 weeks as instructed by your dentist. Routine check-ups every 6 to 8 weeks ensure teeth are tracking according to plan.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Step 5: Retention Phase</h3>
                  <p className="text-xs sm:text-sm text-slate-600">After active movement is complete, custom retainers are provided to stabilize the teeth and keep your new smile in place long-term.</p>
                </div>
              </div>
            </section>

            {/* Aligners Treatment Timeline */}
            <section id="timeline" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Aligners Treatment Timeline
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#081C3A] font-bold">
                      <th className="p-3.5">Stage</th>
                      <th className="p-3.5">Typical Duration</th>
                      <th className="p-3.5">What Happens</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Stage 1: Assessment &amp; Scans</td>
                      <td className="p-3.5">1 Week</td>
                      <td className="p-3.5">Consultation, digital 3D scans, and treatment planning</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Stage 2: Fabrication</td>
                      <td className="p-3.5">2–3 Weeks</td>
                      <td className="p-3.5">Custom aligner sets are precision-manufactured</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Stage 3: Active Treatment</td>
                      <td className="p-3.5">6–12 Months</td>
                      <td className="p-3.5">Wearing 15–30 sequential aligner trays</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Stage 4: Retention Phase</td>
                      <td className="p-3.5">Ongoing</td>
                      <td className="p-3.5">Retainers worn to maintain long-term alignment</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Clear Aligners Cost in Rajkot */}
            <section id="cost" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Clear Aligners Cost in Rajkot
              </h2>
              <p>
                Transparent pricing ensures you know what to expect before starting treatment:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li><strong>Minor Correction Aligners:</strong> Starts from ₹50,000 onwards at Patel Dental Hospital.</li>
                <li><strong>Moderate to Complex Cases:</strong> Final pricing is determined based on total aligner trays required and case complexity.</li>
                <li><strong>Flexible Payment:</strong> Zero-Interest EMI options and structured payment plans are available.</li>
              </ul>
            </section>

            {/* Essential Daily Care Tips for Aligners */}
            <section id="aftercare" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Essential Daily Care Tips for Aligners
              </h2>
              <ul className="space-y-2 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li><strong>Wear 20–22 Hours Daily:</strong> Only remove aligners for eating, drinking (except plain cool water), and brushing.</li>
                <li><strong>Rinse and Clean Daily:</strong> Gently brush aligners with a soft-bristled brush and cool water. Avoid hot water, which can distort the plastic.</li>
                <li><strong>Brush Before Wearing:</strong> Always brush or rinse your teeth after meals before re-inserting your aligners.</li>
                <li><strong>Use a Storage Case:</strong> Whenever aligners are not in your mouth, store them in their protective container to prevent loss or damage.</li>
              </ul>
            </section>

            {/* Frequently Asked Questions (FAQs) */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Frequently Asked Questions (FAQs)
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "Q1. Is clear aligner treatment painful?",
                    a: "Some mild pressure or tightness is normal during the first 1–2 days of wearing a new tray. This indicates the aligners are actively working and usually subsides quickly."
                  },
                  {
                    q: "Q2. Can I eat and drink with aligners on?",
                    a: "You should remove aligners before consuming any food or hot/sugary beverages. You can drink plain cool water while wearing them."
                  },
                  {
                    q: "Q3. What should I do if I lose an aligner tray?",
                    a: "Contact your dental clinic promptly. In most cases, you will be advised to wear your previous set or move to the next set depending on your treatment progress."
                  },
                  {
                    q: "Q4. Are retainers necessary after aligners?",
                    a: "Yes. Teeth have a natural tendency to shift over time. Wearing retainers as advised maintains your alignment and protects your investment in your smile."
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx + 50;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx + 50)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#081C3A] hover:bg-slate-50 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight className={`h-4 w-4 text-[#0D9488] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/40"
                          >
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Schedule an Aligners Consultation in Rajkot */}
            <section id="consultation" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Schedule an Aligners Consultation in Rajkot
              </h2>
              <p>
                To learn if you are a candidate for clear aligners, visit Patel Dental Hospital for a digital smile assessment led by Dr. Vipul Patel and Dr. Kinjal Patel. You can also browse <a href="/en/services/" className="text-[#0D9488] font-bold hover:underline">all services</a> or reach out via our <a href="/en/contact/" className="text-[#0D9488] font-bold hover:underline">contact page</a>.
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs sm:text-sm text-slate-700">
                <p><strong>Consultation:</strong> Free Consultation</p>
                <p><strong>Gayatri Nagar Branch:</strong> 1st Floor, Rameshwar Complex, Opp. SBI Bank, Jalaram Chowk, Rajkot</p>
                <p><strong>Amin Marg Branch:</strong> 1st Floor, Business Centrum Complex, Pandit Dindayal Upadhyay Road, Rajkot</p>
                <p><strong>Timings:</strong> Monday to Saturday: 9:00 AM – 1:00 PM &amp; 4:00 PM – 8:00 PM (Sunday Closed)</p>
                <p><strong>Appointments / Inquiries:</strong> +91 95103 97046</p>
              </div>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Ready for Your Dream Smile?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Book a consultation at Patel Dental Hospital to explore clear aligner treatment options in Rajkot.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Invisible Aligners')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Free Consultation
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to inquire about Invisible Aligners treatment in Rajkot. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    if (selectedPostId === 'choose-dentist-in-rajkot') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Dental Care
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              How to Choose a Dentist in Rajkot: 7 Questions to Ask Before Visiting
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 16 December 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 5 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/choose-dentist-in-rajkot.webp" 
              alt="Guide on how to choose the right dentist in Rajkot by Patel Dental Hospital" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-right-dentist" className="hover:underline flex items-center gap-1">2. Why Choosing the Right Dentist Matters <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#key-questions" className="hover:underline flex items-center gap-1">3. 7 Key Questions to Ask <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#verify-credentials" className="hover:underline flex items-center gap-1">4. How to Verify Credentials <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#red-flags" className="hover:underline flex items-center gap-1">5. Red Flags to Watch Out For <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-patel" className="hover:underline flex items-center gap-1">6. Why Choose Patel Dental Hospital <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#checklist" className="hover:underline flex items-center gap-1">7. First-Time Dental Visit Checklist <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#consultation" className="hover:underline flex items-center gap-1">8. Schedule a Consultation <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <p>
                Finding the right dental clinic in Rajkot is an important decision for your family’s long-term oral health. With many clinics available, knowing what standards to look for helps you choose a dentist who provides safe, transparent, and effective care.
              </p>
              <p>
                At Patel Dental Hospital, we believe in helping patients make well-informed healthcare choices. In this guide, we outline the key questions to ask, credentials to verify, and red flags to watch out for before your first visit.
              </p>
            </section>

            {/* Why Choosing the Right Dentist Matters */}
            <section id="why-right-dentist" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Why Choosing the Right Dentist Matters
              </h2>
              <p>
                A professional dentist does more than just treat an aching tooth. They:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li>Diagnose dental issues accurately in their early stages.</li>
                <li>Explain all possible treatment options clearly.</li>
                <li>Maintain high medical sterilization and hygiene standards.</li>
                <li>Provide clear post-treatment follow-up and care instructions.</li>
              </ul>
              <p>
                Selecting an unverified or outdated clinic can risk misdiagnosis, procedural complications, or unexpected costs.
              </p>
            </section>

            {/* 7 Key Questions to Ask Your Prospective Dentist */}
            <section id="key-questions" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                7 Key Questions to Ask Your Prospective Dentist
              </h2>
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">1. Are You Registered with the Dental Council?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Always verify that the dentist is officially registered with the Dental Council of India (DCI) or the State Dental Council. This confirms they hold recognized qualifications and adhere to professional healthcare standards.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">2. What Is Your Experience in This Specific Procedure?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Clinical experience matters, especially for specialized procedures like <a href="/en/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">Dental Implants</a>, <a href="/en/services/root-canal-treatment/" className="text-[#0D9488] font-bold hover:underline">Root Canal Treatment</a>, or <a href="/en/services/invisible-aligners/" className="text-[#0D9488] font-bold hover:underline">Invisible Aligners</a>. Ask how frequently the clinic performs your required treatment.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">3. What Diagnostic Equipment Do You Use?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Modern diagnostic tools improve accuracy, reduce treatment time, and ensure patient comfort:
                  </p>
                  <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-600">
                    <li><strong>Digital X-rays (RVG):</strong> High-resolution imaging with minimal radiation.</li>
                    <li><strong>3D CBCT Scans:</strong> Critical for precision planning in implant surgeries and complex extractions.</li>
                    <li><strong>Autoclave Sterilization Units:</strong> Standard protocol for clinical safety.</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">4. What Are the Complete Estimated Fees?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    A transparent clinic provides a clear fee structure upfront:
                  </p>
                  <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-600">
                    <li>Free consultation or upfront initial evaluation fee</li>
                    <li>Step-by-step cost breakdown for the recommended treatment</li>
                    <li>Available payment options or zero-interest EMI plans for extensive procedures</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">5. How Do You Handle Urgent Dental Concerns?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Ask about the clinic’s appointment process for toothaches or emergency dental visits during working hours, and what instructions to follow if pain starts suddenly.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">6. Can You Explain the Treatment Plan in Detail?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    A good dentist will explain:
                  </p>
                  <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-600">
                    <li>What caused the problem.</li>
                    <li>Why a particular treatment is recommended.</li>
                    <li>How many visits will be needed and what the recovery timeline looks like.</li>
                  </ul>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">7. What Sterilization Protocols Do You Follow?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Patient safety depends on strict infection control:
                  </p>
                  <ul className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-600">
                    <li>Complete autoclaving of non-disposable instruments between patients.</li>
                    <li>Use of single-use disposable gloves, suction tips, and barrier films.</li>
                    <li>Sanitized operatories and clean clinical surroundings.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How to Verify a Dentist's Credentials in Rajkot */}
            <section id="verify-credentials" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                How to Verify a Dentist's Credentials in Rajkot
              </h2>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li><strong>Check Registration:</strong> Legitimate clinics display the practitioner's degree certificates and state registration numbers in the clinic.</li>
                <li><strong>Visit the Clinic in Person:</strong> Observe the cleanliness of the waiting area and treatment rooms.</li>
                <li><strong>Read Real Reviews:</strong> Check verified patient experiences on Google Maps to gauge service quality and staff behavior.</li>
              </ul>
            </section>

            {/* Red Flags to Watch Out For */}
            <section id="red-flags" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Red Flags to Watch Out For
              </h2>
              <p>
                Be cautious if you notice any of the following during a dental visit:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li>No clear qualifications or registration details displayed.</li>
                <li>Failure to wear standard protective equipment (gloves, masks).</li>
                <li>Pressure to agree to expensive, complex procedures immediately without explanation.</li>
                <li>Vague or hidden fee structures without written estimates.</li>
                <li>Poorly maintained, unhygienic treatment operatories.</li>
              </ul>
            </section>

            {/* Why Choose Patel Dental Hospital, Rajkot? */}
            <section id="why-patel" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Why Choose Patel Dental Hospital, Rajkot?
              </h2>
              <p>
                Serving patients in Rajkot since 2012, Patel Dental Hospital is committed to ethical, transparent, and patient-centered dental care led by Dr. Vipul Patel and Dr. Kinjal Patel.
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li><strong>Qualified &amp; Registered Clinicians:</strong> Certified practitioners registered with the dental council.</li>
                <li><strong>Advanced Technology:</strong> In-house digital X-rays, 3D CBCT imaging, and medical-grade sterilization.</li>
                <li><strong>Transparent Pricing:</strong> Free Consultation available. Complete, detailed treatment estimates before procedure begins.</li>
                <li><strong><a href="/en/services/" className="text-[#0D9488] font-bold hover:underline">Comprehensive Dental Services</a>:</strong> From routine check-ups and root canals to dental implants and aligners under one roof.</li>
                <li><strong>Two Convenient Locations in Rajkot:</strong> Accessible clinics at Gayatri Nagar and Amin Marg.</li>
              </ul>
            </section>

            {/* First-Time Dental Visit Checklist */}
            <section id="checklist" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                First-Time Dental Visit Checklist
              </h2>
              <p>
                Before leaving the clinic, make sure you have:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li>A clear understanding of your diagnosis and treatment options</li>
                <li>A clear fee estimate before treatment starts</li>
                <li>Timeline and number of sittings required</li>
                <li>Post-care instructions or prescription if needed</li>
              </ul>
            </section>

            {/* Schedule a Dental Consultation in Rajkot */}
            <section id="consultation" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                Schedule a Dental Consultation in Rajkot
              </h2>
              <p>
                If you have questions about your oral health or wish to get a professional dental assessment:
              </p>
              <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs sm:text-sm text-slate-700">
                <p><strong>Consultation:</strong> Free Consultation</p>
                <p><strong>Gayatri Nagar Branch:</strong> 1st Floor, Rameshwar Complex, Opp. SBI Bank, Jalaram Chowk, Rajkot</p>
                <p><strong>Amin Marg Branch:</strong> 1st Floor, Business Centrum Complex, Pandit Dindayal Upadhyay Road, Rajkot</p>
                <p><strong>Timings:</strong> Monday to Saturday: 9:00 AM – 1:00 PM &amp; 4:00 PM – 8:00 PM (Sunday Closed)</p>
                <p><strong>Appointments / Inquiries:</strong> <a href="tel:+919510397046" className="text-[#0D9488] font-bold hover:underline">+91 95103 97046</a> · <a href="/en/contact/" className="text-[#0D9488] font-bold hover:underline">Contact Patel Dental Hospital</a></p>
              </div>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Looking for a Trusted Dentist in Rajkot?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Book a free dental consultation at Patel Dental Hospital to discuss your oral health with our experienced clinicians.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('General Consultation')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Free Consultation
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book a dental consultation in Rajkot. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    if (selectedPostId === 'dental-implant-cost-in-rajkot') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Dental Implants
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              Dental Implant Cost in Rajkot: What Factors Affect the Price?
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 15 April 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 6 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/dental-implant-cost-in-rajkot.webp" 
              alt="Dental implant cost in Rajkot pricing factors and treatment guide at Patel Dental Hospital" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#what-is" className="hover:underline flex items-center gap-1">2. What is a Dental Implant? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#price-range" className="hover:underline flex items-center gap-1">3. Dental Implant Cost: Price Range <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#factors" className="hover:underline flex items-center gap-1">4. Factors That Affect Cost <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#types-table" className="hover:underline flex items-center gap-1">5. Types of Implants Available <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#cost-breakdown" className="hover:underline flex items-center gap-1">6. Cost Breakdown in Rajkot <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-choose" className="hover:underline flex items-center gap-1">7. Why Choose Patel Dental Hospital <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#process" className="hover:underline flex items-center gap-1">8. Treatment Process: Step by Step <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#key-factors" className="hover:underline flex items-center gap-1">9. Key Determination Factors <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#payment-emi" className="hover:underline flex items-center gap-1">10. Payment & EMI Options <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#consultation" className="hover:underline flex items-center gap-1">11. Schedule a Consultation <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">12. Frequently Asked Questions <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Section 1: Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                1. Introduction
              </h2>
              <p>
                If you're searching for dental implant cost in Rajkot, you're not alone. Many patients want to understand what affects the price before making a decision. At Patel Dental Hospital, we believe in transparent pricing and helping you make an informed choice.
              </p>
              <p>
                In this guide, we'll break down everything you need to know about dental implant pricing in Rajkot. Explore our comprehensive <a href="/en/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">dental implants service</a> or browse <a href="/en/services/" className="text-[#0D9488] font-bold hover:underline">all services</a> to learn more about our complete oral care solutions.
              </p>
            </section>

            {/* Section 2: What is a Dental Implant? */}
            <section id="what-is" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                2. What is a Dental Implant?
              </h2>
              <p>
                A dental implant is a titanium post that replaces the root of a missing tooth. Once placed, a crown is attached to restore the tooth's function and appearance. Implants are considered one of the most durable and natural-looking solutions for missing teeth.
              </p>
            </section>

            {/* Section 3: Dental Implant Cost in Rajkot: Price Range */}
            <section id="price-range" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                3. Dental Implant Cost in Rajkot: Price Range
              </h2>
              <p>
                At Patel Dental Hospital, dental implants start from ₹15,000 per implant. However, the final cost can vary based on several factors.
              </p>
              <div className="p-4 bg-teal-50/50 border border-teal-100 rounded-xl text-xs sm:text-sm text-teal-950 font-medium">
                <strong>Note:</strong> The price mentioned is a starting point. Your actual cost may vary depending on your specific dental condition, the type of implant chosen, and additional procedures required.
              </div>
            </section>

            {/* Section 4: Factors That Affect Dental Implant Cost */}
            <section id="factors" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                4. Factors That Affect Dental Implant Cost
              </h2>
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">1. Type of Implant System</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Different implant brands offer varying levels of quality and warranty. Premium brands may cost more but come with longer warranties and better success rates.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">2. Number of Implants Needed</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Single tooth implant costs less than full mouth rehabilitation. Multiple implants may qualify for package pricing.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">3. Bone Quality and Quantity</h3>
                  <p className="text-xs sm:text-sm text-slate-600">If your jawbone has weakened due to prolonged tooth loss, you may need a bone graft before implant placement. This adds to the overall cost.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">4. Additional Procedures</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Some patients require sinus lifts, tooth extractions before implant, or temporary prostheses during healing.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">5. Crown Material</h3>
                  <p className="text-xs sm:text-sm text-slate-600">The crown attached to the implant can be made from porcelain-fused-to-metal (PFM), Zirconia (more aesthetic, higher cost), or full ceramic.</p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">6. Dentist's Experience</h3>
                  <p className="text-xs sm:text-sm text-slate-600">Experienced implantologists may charge more, but their expertise reduces the risk of complications.</p>
                </div>
              </div>
            </section>

            {/* Section 5: Types of Dental Implants Available */}
            <section id="types-table" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                5. Types of Dental Implants Available
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#081C3A] font-bold">
                      <th className="p-3.5">Implant Type</th>
                      <th className="p-3.5">Best For</th>
                      <th className="p-3.5">Estimated Cost Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Single Tooth Implant</td>
                      <td className="p-3.5">One missing tooth</td>
                      <td className="p-3.5">₹15,000 – ₹45,000+</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Multiple Implants</td>
                      <td className="p-3.5">Several missing teeth</td>
                      <td className="p-3.5">Customized package</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">All-on-4 / All-on-6</td>
                      <td className="p-3.5">Full mouth rehabilitation</td>
                      <td className="p-3.5">₹2,50,000 - 4,50,000</td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-bold text-[#081C3A]">Immediate Load Implants</td>
                      <td className="p-3.5">Same-day teeth</td>
                      <td className="p-3.5">Higher cost</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 6: How Much Do Dental Implants Cost in Rajkot? */}
            <section id="cost-breakdown" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                6. How Much Do Dental Implants Cost in Rajkot?
              </h2>
              <p>
                The starting prices for dental implant procedures at Patel Dental Hospital are structured as follows:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li><strong>Single Tooth Implant:</strong> Starts from ₹15,000 onwards</li>
                <li><strong>Multiple Teeth Implants:</strong> Starts from ₹48,500 onwards</li>
                <li><strong>Full Mouth Dental Implants:</strong> Starts from ₹2,50,000 onwards</li>
              </ul>
              <p className="text-xs text-slate-500 italic pt-1">
                Note: Final treatment cost depends on bone condition, choice of implant brand, and individual clinical assessment.
              </p>
            </section>

            {/* Section 7: Why Choose Patel Dental Hospital for Dental Implants? */}
            <section id="why-choose" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                7. Why Choose Patel Dental Hospital for Dental Implants?
              </h2>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li><strong>Experienced Team:</strong> Our dentists have years of experience in implantology.</li>
                <li><strong>Advanced Technology:</strong> We use modern equipment for precise implant placement.</li>
                <li><strong>Transparent Pricing:</strong> No hidden charges. You'll know the full cost before treatment.</li>
                <li><strong>Personalized Care:</strong> Every patient gets a customized treatment plan.</li>
              </ul>
            </section>

            {/* Section 8: Dental Implant Process: Step by Step */}
            <section id="process" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                8. Dental Implant Process: Step by Step
              </h2>
              <div className="space-y-3">
                <p>1. <strong>Consultation:</strong> We examine your mouth, take X-rays or CBCT scans, and discuss your options.</p>
                <p>2. <strong>Treatment Planning:</strong> Based on your bone health and budget, we recommend the right implant.</p>
                <p>3. <strong>Implant Placement:</strong> The titanium post is surgically placed under local anesthesia.</p>
                <p>4. <strong>Healing Period:</strong> 3–6 months for the implant to fuse with the bone (osseointegration).</p>
                <p>5. <strong>Crown Placement:</strong> Once healed, a custom crown is attached to restore function.</p>
              </div>
            </section>

            {/* Section 9: Key Factors That Determine Dental Implant Cost */}
            <section id="key-factors" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                9. Key Factors That Determine Dental Implant Cost
              </h2>
              <p>
                The cost of dental implants is not one-size-fits-all. Several clinical and technical factors determine the final estimate:
              </p>
              <div className="space-y-3">
                <p>1. <strong>Number of Implants Needed:</strong> Replacing a single tooth requires one titanium post and crown. Replacing multiple teeth or an entire dental arch requires strategic implant placement (such as All-on-4 or All-on-6 techniques), which varies in material and surgical requirements.</p>
                <p>2. <strong>Bone Density and Bone Grafting:</strong> Implants require sufficient jawbone density for stability. If bone loss has occurred due to long-term missing teeth or gum disease, additional procedures like bone grafting or a sinus lift may be necessary prior to placement.</p>
                <p>3. <strong>Type and Brand of Dental Implant:</strong> Implants are made from biocompatible medical-grade titanium or zirconia. International brands with extensive clinical research may differ in cost based on design, surface treatment, and warranty.</p>
                <p>4. <strong>Choice of Crown (Prosthesis):</strong> The visible crown placed on top of the implant can be ceramic, porcelain-fused-to-metal (PFM), or premium zirconia. Zirconia crowns offer superior strength and lifelike aesthetics.</p>
                <p>5. <strong>Surgical Expertise and Diagnostic Technology:</strong> Precise implant placement relies on 3D CBCT imaging and digital treatment planning. Guided surgical procedures enhance accuracy and long-term success.</p>
              </div>
            </section>

            {/* Section 10: Payment and Flexible EMI Options */}
            <section id="payment-emi" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                10. Payment and Flexible EMI Options
              </h2>
              <p>
                Dental implant treatment is an investment in long-term oral health. To make treatment accessible, Patel Dental Hospital offers:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li>Zero-Interest EMI Options</li>
                <li>Flexible payment support across leading financial partners</li>
              </ul>
            </section>

            {/* Section 11: Schedule a Consultation in Rajkot */}
            <section id="consultation" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                11. Schedule a Consultation in Rajkot
              </h2>
              <p>
                The first step in implant treatment is a comprehensive clinical examination, including digital X-rays and 3D scans, to assess your jawbone and discuss suitable options. Also, if you ever need other restorative procedures like <a href="/en/services/root-canal-treatment/" className="text-[#0D9488] font-bold hover:underline">root canal treatment</a>, our experts are here to assist you.
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs sm:text-sm text-slate-700">
                <p><strong>Consultation:</strong> Free Consultation</p>
                <p><strong>Gayatri Nagar Branch:</strong> 1st Floor, Rameshwar Complex, Opp. SBI Bank, Rajkot</p>
                <p><strong>Amin Marg Branch:</strong> 1st Floor, Business Centrum Complex, Pandit Dindayal Upadhyay Road, Rajkot</p>
                <p><strong>Appointments / Inquiries:</strong> +91 95103 97046</p>
              </div>
            </section>

            {/* Section 12: Frequently Asked Questions (FAQs) */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                12. Frequently Asked Questions (FAQs)
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "Q1: How much does a dental implant cost in Rajkot?",
                    a: "At Patel Dental Hospital, dental implants start from ₹15,000. The final cost depends on the type of implant, additional procedures, and crown material."
                  },
                  {
                    q: "Q2: Are dental implants painful?",
                    a: "The procedure is done under local anesthesia, so you won't feel pain during surgery. Some discomfort is normal during the healing period."
                  },
                  {
                    q: "Q3: How long do dental implants last?",
                    a: "With proper care, dental implants can last 15–25 years or even a lifetime."
                  },
                  {
                    q: "Q4: Is bone grafting necessary for everyone?",
                    a: "No. Bone grafting is only needed if your jawbone has weakened due to prolonged tooth loss or gum disease."
                  },
                  {
                    q: "Q5: Can I get dental implants in one day?",
                    a: "Immediate load implants (same-day teeth) are possible in some cases. Consult our dentist to see if you're a candidate."
                  },
                  {
                    q: "Q6: Does insurance cover dental implants?",
                    a: "Most dental insurance plans in India do not cover implants as they are considered cosmetic. However, some policies may cover part of the cost."
                  },
                  {
                    q: "Q7: What is the success rate of dental implants?",
                    a: "Dental implants have a success rate of 95–98% when placed by experienced dentists and maintained properly."
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#081C3A] hover:bg-slate-50 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight className={`h-4 w-4 text-[#0D9488] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/40"
                          >
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Section 13: Next Steps */}
            <section id="next-steps" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                13. Next Steps
              </h2>
              <p>
                If you're considering dental implants, the first step is a consultation. During this visit, we'll examine your oral health, take necessary X-rays or scans, discuss your treatment options, and provide a detailed cost estimate. Contact Patel Dental Hospital to schedule your implant consultation today.
              </p>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Ready to Restore Your Smile?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Book a consultation with Patel Dental Hospital to discuss your dental implant cost and treatment options.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Dental Implants')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Free Consultation
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to inquire about Dental Implant Cost in Rajkot. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    if (selectedPostId === 'dental-implants-rajkot') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Dental Implants
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              Dental Implants in Rajkot: Complete Guide to Cost, Procedure & Benefits
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 8 August 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 6 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/dental-implant-in-rajkot.jpg" 
              alt="Before after dental implants treatment at Patel Dental Hospital in Rajkot" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#what-are" className="hover:underline flex items-center gap-1">2. What Are Dental Implants? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#who-can" className="hover:underline flex items-center gap-1">3. Who Can Consider Dental Implants? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#benefits" className="hover:underline flex items-center gap-1">4. Benefits of Dental Implants <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#process" className="hover:underline flex items-center gap-1">5. Dental Implant Treatment Process <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#how-long" className="hover:underline flex items-center gap-1">6. How Long Does It Take? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#cost" className="hover:underline flex items-center gap-1">7. Dental Implant Cost in Rajkot <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#aftercare" className="hover:underline flex items-center gap-1">8. Dental Implant Aftercare <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-choose" className="hover:underline flex items-center gap-1">9. Why Choose Patel Dental Hospital <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">10. Frequently Asked Questions <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Section 1: Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                1. Introduction
              </h2>
              <p>
                Missing teeth can impact more than just the appearance of your smile; they can affect your chewing ability, speech, and long-term oral health structure. While traditional tooth replacement solutions like dentures or conventional bridges have been common for decades, modern dental medicine offers a highly durable, long-term option: <strong>dental implants</strong>.
              </p>
              <p>
                Dental implants have revolutionized restorative dentistry. They look, function, and feel like your natural teeth, restoring both oral health and patient confidence. If you are considering replacing a missing tooth or multiple teeth, our advanced <a href="/en/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">dental implants treatment</a> is the first step toward reclaiming a complete, healthy smile.
              </p>
            </section>

            {/* Section 2: What Are Dental Implants? */}
            <section id="what-are" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                2. What Are Dental Implants?
              </h2>
              <p>
                A dental implant is essentially a bio-compatible root replacement that is safely anchored directly into the jawbone. It serves as a strong, long-term foundation for mounting artificial replacement teeth. Unlike other tooth-replacement options, a dental implant consists of three key components:
              </p>
              <ul className="space-y-3 pl-4 list-disc text-slate-600">
                <li>
                  <strong className="text-[#081C3A]">Dental Implant (The Post):</strong> A small screw-like post made of medical-grade titanium. It is surgically positioned into the jawbone, where it eventually integrates with the natural bone over a period of healing.
                </li>
                <li>
                  <strong className="text-[#081C3A]">The Abutment:</strong> A connector piece fitted over the top of the titanium post. Its primary job is to hold and secure the final artificial tooth crown in place.
                </li>
                <li>
                  <strong className="text-[#081C3A]">The Dental Crown:</strong> The visible, custom-designed artificial tooth that is color-matched to your surrounding natural teeth, restoring seamless visual aesthetics and full chewing function.
                </li>
              </ul>
            </section>

            {/* Section 3: Who Can Consider Dental Implants? */}
            <section id="who-can" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                3. Who Can Consider Dental Implants?
              </h2>
              <p>
                Dental implants are suitable for many adult patients in Gujarat who have lost one or more teeth due to decay, gum disease, or trauma. At our state-of-the-art clinic, a specialist <strong>dentist in Rajkot</strong> will evaluate your health. Suitability depends on several key medical and anatomical factors:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">Oral & Jawbone Health</h3>
                  <p className="text-xs text-slate-500 leading-normal">
                    Patients must have healthy gums and sufficient jawbone density to support the titanium post. If bone loss has occurred, our dental specialist in Rajkot may recommend a bone graft.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">Overall General Health</h3>
                  <p className="text-xs text-slate-500 leading-normal">
                    Chronic conditions like diabetes must be managed. A professional clinical evaluation at Patel Dental Hospital determines your eligibility for this advanced dental treatment in Rajkot.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Benefits of Dental Implants */}
            <section id="benefits" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                4. Benefits of Dental Implants
              </h2>
              <p>
                Choosing dental implants provides numerous long-term health and clinical advantages over alternative restorative dental procedures:
              </p>
              <div className="space-y-2.5 my-3">
                {[
                  { title: "Natural-looking appearance", desc: "Crafted to closely replicate the contour, color, and translucency of surrounding teeth." },
                  { title: "Improved chewing & biting capacity", desc: "Firmly anchored in the bone, permitting you to eat hard, crunchy, and tough foods comfortably." },
                  { title: "Better speech & phonetic clarity", desc: "Unlike slipping dentures, implants stay absolutely stationary, preventing slurring or mumbling." },
                  { title: "Long-term tooth replacement", desc: "Designed as a highly durable, long-term restorative solution with proper regular upkeep." },
                  { title: "Helps restore smile confidence", desc: "Allows patients to smile, laugh, and converse openly without worrying about missing teeth." },
                  { title: "Preserves adjacent teeth", desc: "Does not require altering or reducing adjacent healthy teeth in the same way as a conventional bridge." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <CheckCircle className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#081C3A] block text-sm sm:text-base">{item.title}</strong>
                      <span className="text-xs sm:text-sm text-slate-500">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Dental Implant Treatment Process */}
            <section id="process" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                5. Dental Implant Treatment Process
              </h2>
              <p>
                A dental implant treatment is a meticulous multi-step clinical process designed to ensure structural safety and optimal aesthetic success:
              </p>
              <div className="relative border-l-2 border-teal-100 pl-6 ml-3 space-y-6">
                {[
                  { step: "Step 1", title: "Consultation & Examination", desc: "A comprehensive initial clinical assessment of your teeth, jawbone health, and medical history." },
                  { step: "Step 2", title: "Digital Scans & 3D X-rays", desc: "High-resolution 3D CBCT imaging to accurately evaluate bone structure and safely map anatomical nerve paths." },
                  { step: "Step 3", title: "Treatment Planning", desc: "Designing a customized computer-guided surgical template tailored to your specific jaw anatomy." },
                  { step: "Step 4", title: "Implant Placement", desc: "A minor surgical procedure performed under local anesthesia to precisely position the titanium post in the bone." },
                  { step: "Step 5", title: "Healing & Integration", desc: "A process called osseointegration, taking several weeks to months, where the bone naturally fuses with the titanium post." },
                  { step: "Step 6", title: "Crown Placement", desc: "Once integration is complete, a custom dental crown is fabricated and safely mounted on the implant abutment." },
                  { step: "Step 7", title: "Follow-up & Care", desc: "Regular post-treatment evaluations to monitor clinical healing, gum integration, and maintain long-term safety." }
                ].map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] top-1 h-3.5 w-3.5 bg-white border-2 border-[#0D9488] rounded-full flex items-center justify-center">
                      <div className="h-1.5 w-1.5 bg-[#0D9488] rounded-full" />
                    </div>
                    <span className="text-[10px] font-black text-[#0D9488] uppercase tracking-widest">{step.step}</span>
                    <h3 className="font-bold text-sm sm:text-base text-[#081C3A] leading-tight mb-1">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: How Long Does Dental Implant Treatment Take? */}
            <section id="how-long" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                6. How Long Does Dental Implant Treatment Take?
              </h2>
              <p>
                Treatment duration varies significantly depending on the patient's individual condition, the number of implants, jawbone density, healing rates, and the complexity of the treatment plan. 
              </p>
              <p>
                Typically, the entire process can range from 3 to 6 months. In cases where bone density is low and bone grafting is required before placement, the process can take longer to ensure absolute safety and structural integrity. Conversely, specific cases might be eligible for modern immediate-loading solutions. Your dental surgeon will outline a realistic, safe timeline based on your clinical scans.
              </p>
            </section>

            {/* Section 7: Dental Implant Cost in Rajkot */}
            <section id="cost" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                7. Dental Implant Cost in Rajkot
              </h2>
              <div className="p-4 sm:p-5 bg-teal-50/50 border border-teal-100/70 rounded-2xl flex gap-3.5 items-start">
                <AlertCircle className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">Personalized Pricing After Consultation</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Treatment cost varies depending on the implant system, number of implants, crown type, bone condition, and individual treatment requirements. A personalized estimate is provided after a detailed clinical <a href="/en/contact/" className="text-[#0D9488] font-bold hover:underline">appointment and consultation</a>.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8: Dental Implant Aftercare */}
            <section id="aftercare" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                8. Dental Implant Aftercare
              </h2>
              <p>
                Proper maintenance is essential to ensure the long-term success and durability of your dental implants. Patients should practice diligent post-care:
              </p>
              <ul className="space-y-2.5 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li>
                  <strong className="text-[#081C3A]">Maintain Excellent Oral Hygiene:</strong> Brush twice a day with a soft-bristled toothbrush, floss regularly, and use non-abrasive toothpastes to keep surrounding gums clean.
                </li>
                <li>
                  <strong className="text-[#081C3A]">Follow Dentist's Instructions:</strong> Adhere strictly to any dietary guidelines or temporary soft-food phases recommended immediately following the surgical placement.
                </li>
                <li>
                  <strong className="text-[#081C3A]">Attend Follow-up Appointments:</strong> Keep all scheduled post-op checkups so our clinical team can evaluate integration progress and soft-tissue health.
                </li>
                <li>
                  <strong className="text-[#081C3A]">Avoid Smoking:</strong> Tobacco use significantly impairs bone healing and decreases the long-term success rate of dental implants.
                </li>
                <li>
                  <strong className="text-[#081C3A]">Report Any Concerns:</strong> Immediately contact the dental team if you experience unusual throbbing pain, sudden excessive swelling, or feel any movement in the implant.
                </li>
              </ul>
            </section>

            {/* Section 9: Why Choose Patel Dental Hospital for Dental Implants? */}
            <section id="why-choose" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                9. Why Choose Patel Dental Hospital for Dental Implants?
              </h2>
              <p>
                At Patel Dental Hospital, Rajkot, we follow strict clinical standards and state-of-the-art diagnostic protocols to deliver comfortable, highly precise dental implant treatments:
              </p>
              <ul className="space-y-2.5 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li>
                  <strong className="text-[#081C3A]">14+ Years of Clinical Expertise:</strong> Led by <a href="/en/doctors/" className="text-[#0D9488] font-bold hover:underline">Dr. Vipul Patel</a>, our experienced surgical team has safely placed thousands of implants, adhering to international guidelines.
                </li>
                <li>
                  <strong className="text-[#081C3A]">In-House 3D CBCT Imaging:</strong> We utilize advanced, low-radiation Cone Beam Computed Tomography inside our facility, allowing us to perform precise bone mapping and treatment planning without third-party lab delays.
                </li>
                <li>
                  <strong className="text-[#081C3A]">USA-Standard Sterilization:</strong> Patient safety is safeguarded by medical-grade Grade B vacuum autoclaves, UV-C isolation cabinets, and strict clinical hygiene protocols.
                </li>
                <li>
                  <strong className="text-[#081C3A]">Premium Bio-Compatible Systems:</strong> We source only internationally trusted, extensively researched implant systems made from premium biocompatible titanium and zirconia materials.
                </li>
              </ul>
            </section>

            {/* Section 10: Frequently Asked Questions */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                10. Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "Are dental implants painful?",
                    a: "The implant placement procedure is performed under local anesthesia, meaning you should feel minimal to no discomfort during surgery. Mild soreness or swelling may be present for a few days after, which is manageable with standard prescribed pain medication."
                  },
                  {
                    q: "How long do dental implants last?",
                    a: "With correct home hygiene, daily flossing, regular professional dental checkups, and cleanings, a dental implant can serve as a long-lasting tooth replacement solution."
                  },
                  {
                    q: "Can anyone get dental implants?",
                    a: "Most healthy adult patients with suitable bone density are excellent candidates. A thorough clinical assessment, 3D CBCT scan, and general health review are required to determine safety."
                  },
                  {
                    q: "How long does the treatment take?",
                    a: "The timeline ranges from 3 to 6 months. This allows the implant post to securely fuse with the bone (osseointegration) before the permanent, custom-designed crown is placed."
                  },
                  {
                    q: "Can dental implants look natural?",
                    a: "Yes. Every crown is meticulously customized in our dental lab to match the exact translucent properties, contours, and color shade of your natural teeth, creating a completely seamless look."
                  },
                  {
                    q: "How do I know if dental implants are right for me?",
                    a: "The absolute best way is to schedule a professional consultation. Our clinical team will perform diagnostic scans, evaluate your jaw health, and outline your suitable treatment paths."
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#081C3A] hover:bg-slate-50 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight className={`h-4 w-4 text-[#0D9488] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/40"
                          >
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Ready to Restore Your Smile?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Book a consultation with Patel Dental Hospital to discuss your dental implant treatment options.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Dental Implants')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Free Consultation
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book a free consultation for Dental Implants. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    if (selectedPostId === 'braces-vs-clear-aligners') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Orthodontics
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              Braces vs Clear Aligners: Cost & Results in Rajkot
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 1 August 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 5 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/clear-aligner-in-rajkot.jpg" 
              alt="Invisible clear aligners vs traditional metal braces treatment at Patel Dental Hospital in Rajkot" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#braces-intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#traditional-braces" className="hover:underline flex items-center gap-1">2. Understanding Traditional Braces <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#clear-aligners" className="hover:underline flex items-center gap-1">3. What Are Clear Aligners? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#comparison-factors" className="hover:underline flex items-center gap-1">4. Key Comparison Factors <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#decision-guide" className="hover:underline flex items-center gap-1">5. Which Option Is Best For You? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#ortho-care" className="hover:underline flex items-center gap-1">6. Orthodontic Care at PDH <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#braces-faq" className="hover:underline flex items-center gap-1">7. Frequently Asked Questions <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Section 1: Introduction */}
            <section id="braces-intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                1. Introduction
              </h2>
              <p>
                A straight, healthy smile does wonders for your confidence and oral health. Orthodontic treatment has advanced significantly over the years, giving patients more treatment choices than ever before. If you are looking to correct misaligned, crowded, or spaced teeth, the decision typically comes down to two major modern solutions: <strong>Traditional Braces</strong> and <strong>Clear Aligners</strong>.
              </p>
              <p>
                Both systems are designed to safely and gradually move your teeth into optimal cosmetic and functional alignment. If you are seeking professional <a href="/en/services/braces-treatment/" className="text-[#0D9488] font-bold hover:underline">orthodontic braces treatment in Rajkot</a> or modern <a href="/en/services/invisible-aligners/" className="text-[#0D9488] font-bold hover:underline">clear aligners in Rajkot</a>, choosing the right one requires a solid understanding of how each works and how they align with your smile goals.
              </p>
            </section>

            {/* Section 2: Understanding Traditional Braces */}
            <section id="traditional-braces" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                2. Understanding Traditional Braces
              </h2>
              <p>
                Traditional braces are a time-tested, highly dependable system for correcting orthodontic misalignment. They consist of medical-grade metal or ceramic brackets securely bonded to the front of each tooth, connected by a specialized thin metal archwire.
              </p>
              <p>
                During periodic visits, your orthodontist carefully adjusts the archwire to apply constant, gentle pressure, encouraging your teeth to migrate to their correct, healthy positions. Braces are highly effective at treating complex bite issues, severe rotations, and deep vertical misalignments.
              </p>
            </section>

            {/* Section 3: What Are Clear Aligners? */}
            <section id="clear-aligners" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                3. What Are Clear Aligners?
              </h2>
              <p>
                Clear aligners represent a highly aesthetic, virtually invisible modern orthodontic solution. Instead of fixed metal brackets, they utilize a sequential series of custom-made, clear thermoplastic trays that fit snugly and comfortably over your teeth.
              </p>
              <p>
                Each tray is designed to apply precise, strategic force to specific teeth. You wear each set of trays for about 1 to 2 weeks (for 20 to 22 hours per day) before progressing to the next set in the sequence, gradually and comfortably guiding your teeth to a perfect smile alignment.
              </p>
            </section>

            {/* Section 4: Key Comparison Factors */}
            <section id="comparison-factors" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                4. Key Comparison Factors
              </h2>
              <div className="space-y-4 my-4">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">Visual Appearance & Aesthetics</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    <strong>Clear Aligners:</strong> Virtually invisible from a normal distance, making them a popular choice for working adults, teens, and professionals seeking a discreet treatment.<br/>
                    <strong>Traditional Braces:</strong> Visible, though modern ceramic braces offer clear or tooth-colored brackets to reduce visual impact.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">Removability & Oral Hygiene</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    <strong>Clear Aligners:</strong> Completely removable, allowing you to eat, brush, and floss normally without any food restrictions or cleaning difficulties.<br/>
                    <strong>Traditional Braces:</strong> Fixed in place. Patients must learn careful cleaning techniques to brush around wires and avoid hard or sticky foods.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">Comfort & Daily Wear</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    <strong>Clear Aligners:</strong> Smooth, medical-grade plastic trays are highly comfortable and won't scratch or irritate your lips or inner cheeks.<br/>
                    <strong>Traditional Braces:</strong> Brackets and wires may occasionally cause initial sensitivity or mild soft-tissue irritation, which is easily managed with dental wax.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Which Orthodontic Option Fits You Best? */}
            <section id="decision-guide" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                5. Which Orthodontic Option Fits You Best?
              </h2>
              <p>
                The ideal orthodontic choice depends entirely on your specific clinical requirements, daily lifestyle habits, self-discipline, and budget:
              </p>
              <ul className="space-y-2.5 pl-4 list-disc text-slate-600 text-xs sm:text-sm">
                <li>
                  Choose <strong className="text-[#081C3A]">Traditional Braces</strong> if you have severe skeletal alignment issues, complex bite discrepancies, or if you prefer a "set-and-forget" treatment without the responsibility of managing daily tray removal.
                </li>
                <li>
                  Choose <strong className="text-[#081C3A]">Clear Aligners</strong> if you value premium visual aesthetics, desire completely unrestricted dietary freedom, and are highly committed to wearing your plastic trays for at least 22 hours every single day.
                </li>
              </ul>
            </section>

            {/* Section 6: Orthodontic Care at Patel Dental Hospital */}
            <section id="ortho-care" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                6. Orthodontic Care at Patel Dental Hospital
              </h2>
              <p>
                At Patel Dental Hospital, Rajkot, we provide advanced, fully digitalized orthodontic assessments. We offer both standard <a href="/en/services/braces-treatment/" className="text-[#0D9488] font-bold hover:underline">Braces Treatment</a> and premium, custom-designed <a href="/en/services/invisible-aligners/" className="text-[#0D9488] font-bold hover:underline">Invisible Aligners</a> to deliver the highest clinical precision and maximum patient comfort.
              </p>
              <p>
                Our specialized team utilizes cutting-edge intraoral digital scanners and advanced computerized planning software to simulate your beautiful, straight smile even before starting treatment, helping you proceed with absolute confidence.
              </p>
            </section>

            {/* Section 7: Frequently Asked Questions */}
            <section id="braces-faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                7. Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "Are clear aligners as effective as traditional braces?",
                    a: "Yes. For a vast majority of mild, moderate, and common orthodontic alignment cases, clear aligners are exceptionally effective and offer identical clinical results to traditional braces, with much better comfort."
                  },
                  {
                    q: "How many hours a day do I need to wear aligners?",
                    a: "You must wear your clear aligner trays for at least 20 to 22 hours per day. They should only be removed during meals, when drinking hot liquids, and while brushing your teeth."
                  },
                  {
                    q: "Does braces treatment hurt?",
                    a: "The placement of braces or new aligner trays is generally comfortable. You may feel mild tightness or soreness for a few days after adjustments as your teeth adapt and begin moving, which is entirely normal."
                  },
                  {
                    q: "What is the average treatment duration?",
                    a: "The average orthodontic treatment timeline ranges from 12 to 24 months, depending on the complexity of your alignment goals and overall compliance."
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx + 10;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx + 10)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#081C3A] hover:bg-slate-50 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight className={`h-4 w-4 text-[#0D9488] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/40"
                          >
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Ready to Achieve a Straighter Smile?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Book a comprehensive orthodontic assessment at Patel Dental Hospital to find your perfect treatment path.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Invisible Aligners')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Orthodontic Consultation
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book an orthodontic consultation for Invisible Aligners. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    if (selectedPostId === 'maintain-white-teeth-after-whitening') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button 
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog List
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> Cosmetic Dentistry
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              How to Maintain White Teeth After Teeth Whitening in Rajkot
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 25 July 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 4 min read
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-slate-100 shadow-2xs">
            <img 
              src="/white-teeth-in-rajkot.jpg" 
              alt="White teeth scaling and teeth whitening aftercare guide by cosmetic dentist in Rajkot, Patel Dental Hospital" 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Table of Contents
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#whitening-intro" className="hover:underline flex items-center gap-1">1. Introduction <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-1" className="hover:underline flex items-center gap-1">2. Habit 1: Stick to the "White Diet" <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-2" className="hover:underline flex items-center gap-1">3. Habit 2: Diligent Daily Hygiene <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-3" className="hover:underline flex items-center gap-1">4. Habit 3: Use a Straw for Drinks <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-4" className="hover:underline flex items-center gap-1">5. Habit 4: Stay Well Hydrated <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-5" className="hover:underline flex items-center gap-1">6. Habit 5: Schedule Regular Cleanings <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#whitening-care" className="hover:underline flex items-center gap-1">7. Aesthetic Solutions at PDH <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#whitening-faq" className="hover:underline flex items-center gap-1">8. Frequently Asked Questions <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed">
            
            {/* Section 1: Introduction */}
            <section id="whitening-intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                1. Introduction
              </h2>
              <p>
                A professional teeth whitening treatment can instantly remove years of yellowing and deeply embedded stains, leaving you with an incredibly bright, dazzling smile. However, teeth whitening is not a permanent shield against staining; your teeth remain naturally porous and susceptible to new stains over time.
              </p>
              <p>
                To safeguard your beautiful whitening investment and prolong that sparkling brilliance, establishing consistent daily care and dietary habits is essential. The experienced aesthetic dentists at <a href="/en/doctors/" className="text-[#0D9488] font-bold hover:underline">Patel Dental Hospital Rajkot</a> recommend these 5 vital, dentist-approved habits to keep your pearly whites looking brighter for much longer.
              </p>
            </section>

            {/* Section 2: Habit 1: Stick to the "White Diet" for the First 48 Hours */}
            <section id="habit-1" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                2. Habit 1: Stick to the "White Diet" for the First 48 Hours
              </h2>
              <p>
                Immediately after professional teeth whitening, the microscopic pores (dentinal tubules) in your tooth enamel are slightly expanded and highly receptive to absorbing dark pigments. 
              </p>
              <p>
                For the first 48 hours, adhere strictly to a clear-colored or white diet:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-600">
                <li><strong className="text-[#081C3A]">Avoid:</strong> Tea, coffee, dark sodas, red wine, turmeric-rich curries, soy sauce, beets, and berries.</li>
                <li><strong className="text-[#081C3A]">Choose:</strong> Milk, plain yogurt, white rice, pasta with white sauces, chicken breast, fish, egg whites, and potatoes.</li>
              </ul>
            </section>

            {/* Section 3: Habit 2: Practice Diligent Daily Oral Hygiene */}
            <section id="habit-2" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                3. Habit 2: Practice Diligent Daily Oral Hygiene
              </h2>
              <p>
                Preventing plaque buildup is crucial, as plaque attracts and holds food pigments, making your teeth appear dull and yellow.
              </p>
              <p>
                Brush twice a day with a soft-bristled toothbrush and daily flossing. For post-whitening care, we recommend using a non-abrasive whitening toothpaste containing mild stain-lifting polishing agents once or twice a week to gently maintain your surface luster.
              </p>
            </section>

            {/* Section 4: Habit 3: Use a Straw for Colored Beverages */}
            <section id="habit-3" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                4. Habit 3: Use a Straw for Colored Beverages
              </h2>
              <p>
                Giving up coffee, iced tea, or juice completely is difficult for many. The easiest compromise is to drink them through a clean, eco-friendly straw.
              </p>
              <p>
                A straw bypasses your front teeth, directing the liquid straight to the back of your mouth. This significantly minimizes direct staining contact with your prominent, visible "smile-zone" teeth.
              </p>
            </section>

            {/* Section 5: Habit 4: Stay Well Hydrated with Water */}
            <section id="habit-4" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                5. Habit 4: Stay Well Hydrated with Water
              </h2>
              <p>
                Drinking water throughout the day is one of the simplest yet most effective ways to combat staining and tooth decay.
              </p>
              <p>
                Rinsing your mouth with plain water immediately after consuming colored foods or snacks washes away loose pigments, sugars, and dental acids before they can settle on your enamel, keeping your smile naturally clean.
              </p>
            </section>

            {/* Section 6: Habit 5: Schedule Regular Professional Dental Cleanings */}
            <section id="habit-5" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                6. Habit 5: Schedule Regular Professional Dental Cleanings
              </h2>
              <p>
                No matter how diligent you are at home, tough mineralized tartar and deep extrinsic stains will eventually build up over several months.
              </p>
              <p>
                Visiting your dentist twice a year for routine scaling and polishing is key. Your hygienist can comfortably polish away stubborn outer coffee or tea stains, keeping your underlying white smile intact. If you want to brighten your teeth again, our professional <a href="/en/services/teeth-whitening/" className="text-[#0D9488] font-bold hover:underline">Teeth Whitening</a> treatment is highly safe, reliable, and comfortable.
              </p>
            </section>

            {/* Section 7: Aesthetic Solutions at Patel Dental Hospital */}
            <section id="whitening-care" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                7. Aesthetic Solutions at Patel Dental Hospital
              </h2>
              <p>
                At Patel Dental Hospital, Rajkot, we offer premium, medical-grade tooth whitening treatments that deliver outstanding results under strict clinical supervision.
              </p>
              <p>
                We use advanced, tissue-safe cool light bleaching systems and medical-grade desensitizing agents to help you enjoy a comfortable treatment that is customized to your exact baseline shade.
              </p>
            </section>

            {/* Section 8: Frequently Asked Questions */}
            <section id="whitening-faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                8. Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "How long does professional teeth whitening last?",
                    a: "On average, professional whitening results last between 1 to 2 years. This depends heavily on your diet, smoking habits, and home hygiene diligence."
                  },
                  {
                    q: "Will teeth whitening cause permanent tooth sensitivity?",
                    a: "No. Any sensitivity felt immediately after a whitening session is temporary and completely resolves within 24 to 48 hours. Our clinic uses special desensitizing gel to ensure comfort."
                  },
                  {
                    q: "Can charcoal toothpaste maintain my white teeth?",
                    a: "We do not recommend charcoal toothpaste. Charcoal is highly abrasive and can wear down your protective enamel over time, exposing the yellow dentin layer beneath."
                  },
                  {
                    q: "How often can I get professional teeth whitening?",
                    a: "We recommend professional whitening no more than once a year to preserve your natural enamel structure and prevent pulp sensitivity."
                  }
                ].map((faq, idx) => {
                  const isOpen = activeFaq === idx + 20;
                  return (
                    <div 
                      key={idx}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white transition-all duration-200"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : idx + 20)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-[#081C3A] hover:bg-slate-50 cursor-pointer focus:outline-none"
                      >
                        <span>{faq.q}</span>
                        <ChevronRight className={`h-4 w-4 text-[#0D9488] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/40"
                          >
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

          </div>

          {/* Final CTA Box */}
          <footer className="mt-12 p-6 sm:p-8 bg-[#081C3A] text-white rounded-2xl sm:rounded-3xl text-center space-y-4">
            <h3 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Ready to Brighten Your Smile?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-medium">
              Schedule a professional teeth whitening consultation with Patel Dental Hospital today.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Teeth Whitening')}
                className="px-6 py-3 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                Book Whitening Appointment
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book a Teeth Whitening appointment. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </footer>
        </article>
      );
    }

    // Default Fallback details for other mock posts
    const activePost = BLOG_POSTS.find(p => p.id === selectedPostId);
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <button 
          onClick={handleBackToList}
          className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog List
        </button>

        <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] uppercase px-3 py-1 rounded-full font-extrabold mb-4">
          {activePost?.category}
        </span>
        <h1 className="font-sans font-black text-2xl sm:text-3xl text-[#081C3A] leading-tight mb-4">{activePost?.title}</h1>
        <div className="flex gap-4 text-xs font-semibold text-slate-400 mb-8">
          <span>{activePost?.date}</span>
          <span>·</span>
          <span>{activePost?.readingTime}</span>
        </div>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8 border">
          <img src={activePost?.image} alt={activePost?.imageAlt} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>

        <div className="prose max-w-none text-slate-600 space-y-6 font-sans font-medium text-sm sm:text-base leading-relaxed">
          <p>{activePost?.excerpt}</p>
          <p>
            Our medical specialists are currently compiling the full text, clinical studies, and medical illustrations for this guide. Please visit again soon or schedule a direct consultation with our clinic doctors for immediate questions.
          </p>
        </div>

        <div className="mt-10 p-6 bg-slate-50 border border-slate-100 rounded-2xl text-center space-y-4">
          <h3 className="font-sans font-bold text-[#081C3A] text-base">Want to learn more?</h3>
          <button
            onClick={() => openAppointmentModal(activePost?.category)}
            className="px-6 py-2.5 bg-[#0D9488] hover:bg-teal-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition cursor-pointer"
          >
            Consult Our Doctors
          </button>
        </div>
      </div>
    );
  };

  return (
    <div id="blog-page-root" className="bg-[#FAFAFC] min-h-screen">
      
      {/* Page Title Header Banner (Always rendered cleanly) */}
      <section className="pt-[108px] sm:pt-[124px] lg:pt-[140px] pb-10 bg-white border-b border-slate-100 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[#0D9488] font-extrabold text-xs tracking-widest uppercase flex items-center justify-center gap-1.5 mb-1">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> Dental Library & Patient Guides
            </span>
            {selectedPostId ? (
              <h2 className="text-[#081C3A] text-2xl sm:text-3xl lg:text-4xl font-sans font-black tracking-tight leading-tight text-center">
                Read Article
              </h2>
            ) : (
              <h1 className="text-[#081C3A] text-2xl sm:text-3xl lg:text-4xl font-sans font-black tracking-tight leading-tight text-center">
                Patel Dental Blog
              </h1>
            )}
            <p className="text-slate-500 text-xs sm:text-sm md:text-base font-sans font-medium leading-relaxed max-w-2xl mx-auto">
              {selectedPostId 
                ? "Understand the scientific foundations, clinical procedures, and home care practices." 
                : "Professional guidelines, treatment walkthroughs, and orthodontic advice published by the experienced dental team at Patel Dental Hospital, Rajkot."}
            </p>
            <div className="h-[3.5px] w-12 bg-[#0D9488] mx-auto rounded-full mt-3" />
          </div>
        </div>
      </section>

      {/* Main Blog Contents */}
      <section className="py-12 bg-white/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {selectedPostId ? (
              <motion.div
                key="detail-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                {renderDetailView()}
              </motion.div>
            ) : (
              <motion.div
                key="list-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-10"
              >
                {/* Search and Category Filters */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-150/80 shadow-3xs">
                  {/* Search Input */}
                  <div className="relative w-full md:max-w-xs">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Search dental guides..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] font-sans font-medium"
                    />
                  </div>

                  {/* Category Pills */}
                  <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          selectedCategory === cat 
                            ? 'bg-[#0D9488] text-white border border-[#0D9488] shadow-xs' 
                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid layout using original premium blog cards */}
                {filteredPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                      <article 
                        key={post.id}
                        className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs hover:shadow-xs transition-all duration-300 flex flex-col group"
                      >
                        {/* Card Image */}
                        <div 
                          onClick={() => handlePostClick(post.id)}
                          className="aspect-[16/10] overflow-hidden bg-white border-b border-slate-100 cursor-pointer relative"
                        >
                          <img 
                            src={post.image} 
                            alt={post.imageAlt || post.title} 
                            className="w-full h-full object-contain transition-all duration-300"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Card Content */}
                        <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {post.date}
                              </span>
                              <span>·</span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {post.readingTime}
                              </span>
                            </div>
                            <h3 
                              onClick={() => handlePostClick(post.id)}
                              className="font-sans font-bold text-[#081C3A] text-base leading-snug group-hover:text-[#0D9488] transition-colors cursor-pointer"
                            >
                              {post.title}
                            </h3>
                            <p className="text-slate-500 text-xs sm:text-sm font-sans leading-relaxed line-clamp-3">
                              {post.excerpt}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-100">
                            <button
                              onClick={() => handlePostClick(post.id)}
                              className="inline-flex items-center gap-1 text-xs font-black text-[#0D9488] uppercase tracking-wider group-hover:gap-1.5 transition-all cursor-pointer"
                            >
                              READ MORE <span className="font-sans font-black">→</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-white border rounded-2xl max-w-md mx-auto p-8 space-y-3">
                    <Search className="h-10 w-10 text-slate-300 mx-auto" />
                    <h3 className="font-sans font-bold text-[#081C3A] text-base">No dental guides found</h3>
                    <p className="text-slate-400 text-xs">
                      Try adjusting your keywords or selecting a different category.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    </div>
  );
}
