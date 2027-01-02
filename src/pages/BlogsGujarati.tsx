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
    title: 'રાજકોટમાં ડહાપણની દાઢ કઢાવવી (વિઝડમ ટૂથ રીમુવલ): દર્દ રહિત સર્જરી, ખર્ચ, રિકવરી અને ખોરાકની માર્ગદર્શિકા',
    excerpt: 'રાજકોટમાં ડહાપણની દાઢ (Wisdom Tooth) ના દર્દ રહિત નિવારણ માટે ડૉ. વિપુલ પટેલ (M.D.S. ઓરલ સર્જન) દ્વારા સંપૂર્ણ માર્ગદર્શિકા: પિઝોસર્જરી, ખર્ચ (₹૨,૦૦૦ થી શરૂ), રિકવરી અને ડાયેટ ટિપ્સ.',
    date: '2 જાન્યુઆરી 2027',
    readingTime: '8 મિનિટનો સમય',
    category: 'ઓરલ સર્જરી',
    image: '/wisdom-tooth-removal-in-rajkot.webp',
    imageAlt: 'Wisdom tooth removal and extraction surgery in Rajkot at Patel Dental Hospital',
    seoTitle: 'રાજકોટમાં ડહાપણની દાઢ કઢાવવી | વિઝડમ ટૂથ રીમુવલ ખર્ચ & સારવાર | પટેલ ડેન્ટલ હોસ્પિટલ',
    metaDescription: 'રાજકોટમાં ડહાપણની દાઢનું પેઇનલેસ એક્સટ્રેક્શન ડૉ. વિપુલ પટેલ (MDS ઓરલ સર્જન) દ્વારા. પિઝો ટેકનોલોજી, ₹૨,૦૦૦ થી શરૂ, ૩-૫ દિવસમાં રિકવરી. ફ્રી કન્સલ્ટેશન માટે સંપર્ક કરો!',
    primaryKeyword: 'wisdom tooth removal in Rajkot',
    secondaryKeywords: ['ડહાપણની દાઢ રાજકોટ', 'wisdom tooth extraction cost Rajkot', 'painless wisdom tooth surgery Rajkot', 'ડહાપણની દાઢનો દુખાવો']
  },

  {
    id: 'root-canal-treatment-in-rajkot-guide',
    title: 'રાજકોટમાં રૂટ કેનાલ સારવાર: તબક્કાવાર પ્રક્રિયા, રિકવરી અને પ્રશ્નોત્તરી',
    excerpt: 'રાજકોટમાં રૂટ કેનાલ સારવાર વિશે દર્દીઓ માટે સરળ માર્ગદર્શિકા: સારવારના તબક્કા, દુખાવાની સારસંભાળ, રિકવરી સમયગાળો અને કાળજી વિશે પટેલ ડેન્ટલ હોસ્પિટલની માહિતી.',
    date: '17 ડિસેમ્બર 2026',
    readingTime: '6 મિનિટનો સમય',
    category: 'ડેન્ટલ કેર',
    image: '/root-canal-treatment-in-rajkot-guide.webp',
    imageAlt: 'Root canal treatment in Rajkot step by step process and recovery guide by Patel Dental Hospital',
    seoTitle: 'રાજકોટમાં રૂટ કેનાલ સારવાર: તબક્કાવાર પ્રક્રિયા, રિકવરી અને પ્રશ્નોત્તરી',
    metaDescription: 'રાજકોટમાં રૂટ કેનાલ સારવાર વિશે દર્દીઓ માટે સરળ માર્ગદર્શિકા: સારવારના તબક્કા, દુખાવાની સારસંભાળ, રિકવરી સમયગાળો અને કાળજી વિશે પટેલ ડેન્ટલ હોસ્પિટલની માહિતી.',
    primaryKeyword: 'root canal treatment rajkot',
    secondaryKeywords: ['root canal in Rajkot', 'RCT cost Rajkot', 'painless root canal Rajkot', 'endodontist in Rajkot']
  },
  {
    id: 'aligners-treatment-process-timeline-guide',
    title: 'રાજકોટમાં એલાઇનર્સ સારવાર: પ્રક્રિયા, સમયગાળો, ખર્ચ અને કાળજી માર્ગદર્શિકા',
    excerpt: 'રાજકોટમાં ક્લિયર એલાઇનર્સ સારવાર વિશે સંપૂર્ણ માહિતી: સારવાર પ્રક્રિયા, સમયગાળો, બ્રેસીસ સાથે સરખામણી અને ખર્ચ વિશે પટેલ ડેન્ટલ હોસ્પિટલની માર્ગદર્શિકા.',
    date: '16 ડિસેમ્બર 2026',
    readingTime: '6 મિનિટનો સમય',
    category: 'ઓર્થોડોન્ટિક્સ',
    image: '/aligners-treatment-process-timeline-guide.webp',
    imageAlt: 'Dental aligners treatment in Rajkot process timeline and care guide at Patel Dental Hospital',
    seoTitle: 'રાજકોટમાં એલાઇનર્સ સારવાર: પ્રક્રિયા, સમયગાળો, ખર્ચ અને કાળજી માર્ગદર્શિકા',
    metaDescription: 'રાજકોટમાં ક્લિયર એલાઇનર્સ સારવાર વિશે સંપૂર્ણ માહિતી: સારવાર પ્રક્રિયા, સમયગાળો, બ્રેસીસ સાથે સરખામણી અને ખર્ચ વિશે પટેલ ડેન્ટલ હોસ્પિટલની માર્ગદર્શિકા.',
    primaryKeyword: 'dental aligners treatment',
    secondaryKeywords: ['invisible aligners in Rajkot', 'clear aligners Rajkot', 'aligners cost Rajkot', 'teeth aligners process']
  },
  {
    id: 'choose-dentist-in-rajkot',
    title: 'રાજકોટમાં ડેન્ટિસ્ટ કેવી રીતે પસંદ કરવા: મુલાકાત પહેલાં પૂછવા જેવા 7 પ્રશ્નો',
    excerpt: 'રાજકોટમાં યોગ્ય ડેન્ટિસ્ટ પસંદ કરવા માટે ધ્યાનમાં રાખવા જેવી બાબતો, પૂછવા જેવા 7 મહત્વના પ્રશ્નો અને ક્લિનિક પસંદગીની સરળ માર્ગદર્શિકા વાંચો.',
    date: '16 ડિસેમ્બર 2026',
    readingTime: '5 મિનિટનો સમય',
    category: 'ડેન્ટલ કેર',
    image: '/choose-dentist-in-rajkot.webp',
    imageAlt: 'Guide on how to choose the right dentist in Rajkot by Patel Dental Hospital',
    seoTitle: 'રાજકોટમાં ડેન્ટિસ્ટ કેવી રીતે પસંદ કરવા: મુલાકાત પહેલાં પૂછવા જેવા 7 પ્રશ્નો',
    metaDescription: 'રાજકોટમાં યોગ્ય ડેન્ટિસ્ટ પસંદ કરવા માટે ધ્યાનમાં રાખવા જેવી બાબતો, પૂછવા જેવા 7 મહત્વના પ્રશ્નો અને ક્લિનિક પસંદગીની સરળ માર્ગદર્શિકા વાંચો.',
    primaryKeyword: 'dentist in rajkot',
    secondaryKeywords: ['best dentist in Rajkot', 'dental clinic in Rajkot', 'dental hospital in Rajkot', 'choose dentist Rajkot']
  },
  {
    id: 'dental-implant-cost-in-rajkot',
    title: 'રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટ ખર્ચ: કિંમતને કયા પરિબળો અસર કરે છે?',
    excerpt: 'રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટનો ખર્ચ કેટલો થાય છે? કિંમતને અસર કરતા પરિબળો, ઈમ્પ્લાન્ટના પ્રકારો અને યોગ્ય વિકલ્પ કેવી રીતે પસંદ કરવો તે જાણો પટેલ ડેન્ટલ હોસ્પિટલ ખાતે.',
    date: '15 ડિસેમ્બર 2026',
    readingTime: '6 મિનિટનો સમય',
    category: 'ડેન્ટલ ઈમ્પ્લાન્ટ',
    image: '/dental-implant-cost-in-rajkot.webp',
    imageAlt: 'રાજકોટમાં પટેલ ડેન્ટલ હોસ્પિટલ ખાતે ડેન્ટલ ઈમ્પ્લાન્ટ ખર્ચ અને ટ્રીટમેન્ટ માર્ગદર્શિકા',
    seoTitle: 'રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટ ખર્ચ: કિંમતને કયા પરિબળો અસર કરે છે?',
    metaDescription: 'રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટનો ખર્ચ કેટલો થાય છે? કિંમતને અસર કરતા પરિબળો, ઈમ્પ્લાન્ટના પ્રકારો અને યોગ્ય વિકલ્પ કેવી રીતે પસંદ કરવો તે જાણો પટેલ ડેન્ટલ હોસ્પિટલ ખાતે.',
    primaryKeyword: 'dental implant cost in Rajkot',
    secondaryKeywords: ['dental implants in Rajkot', 'implant cost Rajkot', 'single tooth implant cost', 'full mouth implant cost Rajkot']
  },
  {
    id: 'dental-implants-rajkot',
    title: 'રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટ: ટ્રીટમેન્ટ, ફાયદા અને ખર્ચની સંપૂર્ણ માર્ગદર્શિકા',
    excerpt: 'પટેલ ડેન્ટલ હોસ્પિટલ, રાજકોટ ખાતે ડેન્ટલ ઈમ્પ્લાન્ટ ટ્રીટમેન્ટની સંપૂર્ણ માર્ગદર્શિકા વાંચો: ખર્ચ, પ્રક્રિયા અને ફાયદા.',
    date: '8 ઓગસ્ટ 2026',
    readingTime: '6 મિનિટનો સમય',
    category: 'ડેન્ટલ ઈમ્પ્લાન્ટ',
    image: '/dental-implant-in-rajkot.jpg',
    imageAlt: 'પટેલ ડેન્ટલ હોસ્પિટલ, રાજકોટ ખાતે ડેન્ટલ ઈમ્પ્લાન્ટ ટ્રીટમેન્ટ પહેલા અને પછી',
    seoTitle: 'રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટ: ખર્ચ, પ્રક્રિયા અને ફાયદા',
    metaDescription: 'શું તમે રાજકોટમાં દાંતના ઈમ્પ્લાન્ટ વિશે માહિતી શોધી રહ્યા છો? પટેલ ડેન્ટલ હોસ્પિટલ ખાતે ડેન્ટલ ઈમ્પ્લાન્ટ ટ્રીટમેન્ટની સંપૂર્ણ માર્ગદર્શિકા વાંચો.',
    primaryKeyword: 'Dental Implants in Rajkot',
    secondaryKeywords: ['best dental clinic in Rajkot', 'dental implant treatment', 'dental implant cost in Rajkot', 'implant specialist dentist Rajkot']
  },
  {
    id: 'braces-vs-clear-aligners',
    title: 'પરફેક્ટ સ્માઈલનો માર્ગ: બ્રેસીસ વિરુદ્ધ ક્લિયર એલાઈનર્સ',
    excerpt: 'પરંપરાગત બ્રેસીસ અને ક્લિયર એલાઈનર્સની તુલના કરો, જેમાં ફાયદા, ટ્રીટમેન્ટમાં તફાવત, આરામ, દેખાવ અને રાજકોટમાં ઓર્થોડોન્ટિક ખર્ચનો સમાવેશ થાય છે.',
    date: '1 ઓગસ્ટ 2026',
    readingTime: '5 મિનિટનો સમય',
    category: 'ઓર્થોડોન્ટિક્સ',
    image: '/clear-aligner-in-rajkot.jpg',
    imageAlt: 'પટેલ ડેન્ટલ હોસ્પિટલ, રાજકોટ ખાતે અદ્રશ્ય ક્લિયર એલાઈનર્સ વિરુદ્ધ પરંપરાગત મેટલ બ્રેસીસ ટ્રીટમેન્ટ',
    seoTitle: 'બ્રેસીસ વિરુદ્ધ ક્લિયર એલાઈનર્સ: રાજકોટમાં ખર્ચ અને પરિણામો',
    metaDescription: 'બ્રેસીસ કે ક્લિયર એલાઈનર્સ? ઓર્થોડોન્ટિક ટ્રીટમેન્ટ ખર્ચ, ફાયદા અને રાજકોટમાં અદ્રશ્ય એલાઈનર્સ વિશેની અમારી સંપૂર્ણ સરખામણી માર્ગદર્શિકા વાંચો.',
    primaryKeyword: 'Braces vs Clear Aligners',
    secondaryKeywords: ['braces treatment in Rajkot', 'clear aligners Rajkot', 'invisible aligners Rajkot', 'best dentist in Rajkot']
  },
  {
    id: 'maintain-white-teeth-after-whitening',
    title: 'દાંત સફેદ કરાવ્યા પછી ચમકતા રાખવા માટેની ૫ મહત્વપૂર્ણ આદતો',
    excerpt: 'પટેલ ડેન્ટલ હોસ્પિટલ રાજકોટ ખાતે પ્રોફેશનલ ટીથ વ્હાઇટનિંગ ટ્રીટમેન્ટ પછી વધુ સફેદ અને સ્વસ્થ દાંત જાળવી રાખવા માટે ડેન્ટિસ્ટ દ્વારા મંજૂર કરાયેલી ૫ દૈનિક આદતો જાણો.',
    date: '25 જુલાઈ 2026',
    readingTime: '4 મિનિટનો સમય',
    category: 'કોસ્મેટિક ડેન્ટિસ્ટ્રી',
    image: '/white-teeth-in-rajkot.jpg',
    imageAlt: 'પટેલ ડેન્ટલ હોસ્પિટલ, કોસ્મેટિક ડેન્ટિસ્ટ રાજકોટ દ્વારા ટીથ સ્કેલિંગ અને વ્હાઇટનિંગ પછીની સંભાળ માર્ગદર્શિકા',
    seoTitle: 'રાજકોટમાં ટીથ વ્હાઇટનિંગ પછી સફેદ દાંત કેવી રીતે જાળવી રાખવા',
    metaDescription: 'પટેલ ડેન્ટલ હોસ્પિટલ રાજકોટ ખાતે પ્રોફેશનલ ટીથ વ્હાઇટનિંગ ટ્રીટમેન્ટ પછી વધુ સફેદ અને સ્વસ્થ દાંત જાળવી રાખવા માટે ડેન્ટિસ્ટ દ્વારા મંજૂર કરાયેલી ૫ દૈનિક આદતો જાણો.',
    primaryKeyword: 'maintain white teeth after whitening',
    secondaryKeywords: ['teeth whitening in Rajkot', 'teeth whitening aftercare', 'professional teeth whitening', 'dental treatment in Rajkot']
  }
];

interface BlogsProps {
  openAppointmentModal: (preselectedTreatment?: string) => void;
  setCurrentPage: (page: any) => void;
  currentPage?: string;
}

export default function BlogsGujarati({ openAppointmentModal, setCurrentPage, currentPage }: BlogsProps) {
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
  const [selectedCategory, setSelectedCategory] = useState('બધા');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const selectedPost = BLOG_POSTS.find(p => p.id === selectedPostId);
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://pdhrajkot.com';

  useSEO({
    title: selectedPost 
      ? `${selectedPost.seoTitle} | પટેલ ડેન્ટલ હોસ્પિટલ`
      : 'ડેન્ટલ આરોગ્ય બ્લોગ અને લેખો | પટેલ ડેન્ટલ હોસ્પિટલ',
    description: selectedPost
      ? selectedPost.metaDescription
      : 'રાજકોટની પટેલ ડેન્ટલ હોસ્પિટલના સત્તાવાર બ્લોગમાં દાંતની સંભાળ, ડેન્ટલ ઇમ્પ્લાન્ટ, મોઢાની સ્વચ્છતા અને અદ્રશ્ય તાર સંબંધિત માહિતીપ્રદ લેખો વિગતે વાંચો.',
    keywords: selectedPost
      ? `${selectedPost.primaryKeyword}, ${selectedPost.secondaryKeywords.join(', ')}`
      : 'Dental Implants Rajkot, Dental Blog Rajkot, Patel Dental Hospital Blog, Best Implant Dentist Rajkot, Dentist Blog Gujarat',
    canonicalUrl: selectedPost
      ? `https://pdhrajkot.com/blog/${selectedPost.id}/`
      : `https://pdhrajkot.com/blogs/`,
    ogTitle: selectedPost ? selectedPost.seoTitle : undefined,
    ogDescription: selectedPost ? selectedPost.metaDescription : undefined,
    ogImage: selectedPost ? selectedPost.image : undefined,
    ogType: selectedPost ? 'article' : 'website',
    schema: selectedPost ? {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://pdhrajkot.com/blog/${selectedPost.id}/`
      },
      "headline": selectedPost.title,
      "description": selectedPost.metaDescription,
      "image": `${origin}${selectedPost.image}`,
      "datePublished": selectedPost.id === 'wisdom-tooth-removal-rajkot-guide' ? '2027-01-02' : selectedPost.id === 'aligners-treatment-process-timeline-guide' ? '2026-12-16' : selectedPost.id === 'choose-dentist-in-rajkot' ? '2026-12-16' : selectedPost.id === 'dental-implant-cost-in-rajkot' ? '2026-04-15' : selectedPost.id === 'dental-implants-rajkot' ? '2026-08-08' : selectedPost.id === 'braces-vs-clear-aligners' ? '2026-08-01' : '2026-07-25',
      "dateModified": selectedPost.id === 'wisdom-tooth-removal-rajkot-guide' ? '2027-01-02' : selectedPost.id === 'aligners-treatment-process-timeline-guide' ? '2026-12-16' : selectedPost.id === 'choose-dentist-in-rajkot' ? '2026-12-16' : selectedPost.id === 'dental-implant-cost-in-rajkot' ? '2026-04-15' : selectedPost.id === 'dental-implants-rajkot' ? '2026-08-08' : selectedPost.id === 'braces-vs-clear-aligners' ? '2026-08-01' : '2026-07-25',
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
    const path = `/blog/${postId}/`;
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
    const path = '/blogs/';
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    if (setCurrentPage) {
      setCurrentPage('blogs');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const categories = ['બધા', 'ડેન્ટલ કેર', 'ડેન્ટલ ઈમ્પ્લાન્ટ', 'ઓર્થોડોન્ટિક્સ', 'કોસ્મેટિક ડેન્ટિસ્ટ્રી'];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'બધા' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Render Single Blog Post Detail
  const renderDetailView = () => {
    if (selectedPostId === 'wisdom-tooth-removal-rajkot-guide') {
      return (
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Back button */}
          <button
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8">
            <span className="inline-flex items-center gap-1 bg-teal-50 text-[#0D9488] border border-teal-100 text-[10px] sm:text-xs font-extrabold uppercase px-3 py-1 rounded-full">
              <Tag className="h-3 w-3" /> ઓરલ સર્જરી &amp; ઇમ્પેક્શન
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight">
              રાજકોટમાં ડહાપણની દાઢ કઢાવવી (વિઝડમ ટૂથ રીમુવલ): દર્દ રહિત સર્જરી, ખર્ચ, રિકવરી અને ખોરાકની માર્ગદર્શિકા
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 2 જાન્યુઆરી 2027
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 8 મિનિટનો સમય
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5 text-[#0D9488]">
                <Award className="h-4 w-4" /> ડૉ. વિપુલ પટેલ (M.D.S. ઓરલ &amp; મેક્સિલોફેસિયલ સર્જન)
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

          {/* Quick Direct Answer Summary Box */}
          <div className="bg-gradient-to-br from-teal-50/80 to-blue-50/50 border border-teal-200/70 rounded-2xl p-5 sm:p-6 mb-10 text-slate-800">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0D9488] text-white flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <h3 className="font-sans font-black text-[#081C3A] text-base sm:text-lg">
                  ઝડપી સારાંશ: રાજકોટમાં ડહાપણની દાઢનું દર્દ રહિત નિવારણ
                </h3>
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-slate-700">
                  રાજકોટમાં <strong>પટેલ ડેન્ટલ હોસ્પિટલ</strong> ખાતે <strong>ડૉ. વિપુલ પટેલ (M.D.S. ઓરલ &amp; મેક્સિલોફેસિયલ સર્જન)</strong> દ્વારા 3D CBCT સ્કેન અને અલ્ટ્રાસોનિક પિઝોસર્જરી (Piezosurgery) ટેકનોલોજીથી ડહાપણની દાઢ કોઈપણ દુખાવા વગર માત્ર ૨૦ થી ૩૦ મિનિટમાં દૂર કરવામાં આવે છે. ક્લિનિકમાં સાદા એક્સટ્રેક્શનનો ખર્ચ <strong>₹૨,૦૦૦</strong> થી અને સર્જિકલ ઇમ્પેક્શનનો ખર્ચ <strong>₹૩,૫૦૦</strong> થી શરૂ થાય છે. અમીન માર્ગ અને ગાયત્રીનગર શાખા પર નિઃશુલ્ક તપાસ (Free Consultation) ઉપલબ્ધ છે.
                </p>
              </div>
            </div>
          </div>

          {/* Table of Contents & Quick Navigation */}
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> અનુક્રમણિકા (વિષય સૂચિ)
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#what-is-wisdom-tooth" className="hover:underline flex items-center gap-1">૧. ડહાપણની દાઢ શું છે અને શા માટે દુખાવો થાય છે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#signs-symptoms" className="hover:underline flex items-center gap-1">૨. ડહાપણની દાઢ કઢાવવાના મુખ્ય લક્ષણો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#piezo-technology" className="hover:underline flex items-center gap-1">૩. અદ્યતન અલ્ટ્રાસોનિક પિઝોસર્જરી &amp; 3D CBCT <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#step-by-step" className="hover:underline flex items-center gap-1">૪. સર્જિકલ એક્સટ્રેક્શનના ૫ તબક્કા <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#cost-rajkot" className="hover:underline flex items-center gap-1">૫. રાજકોટમાં સારવારનો વાસ્તવિક ખર્ચ <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#recovery-timeline" className="hover:underline flex items-center gap-1">૬. રિકવરી ટાઈમલાઈન (દિવસ ૧ થી ૭) <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#diet-guide" className="hover:underline flex items-center gap-1">૭. ખોરાકની કાળજી: શું ખાવું અને શું ન ખાવું <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#prevent-dry-socket" className="hover:underline flex items-center gap-1">૮. ડ્રાય સોકેટ (Dry Socket) થી બચવાના ઉપાય <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-dr-vipul-patel" className="hover:underline flex items-center gap-1">૯. પટેલ ડેન્ટલ હોસ્પિટલ શા માટે શ્રેષ્ઠ છે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">૧૦. વારંવાર પૂછાતા પ્રશ્નો (FAQs) <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Post Content */}
          <div className="space-y-10 text-slate-700 leading-relaxed font-normal text-sm sm:text-base">

            {/* Section 1 */}
            <section id="what-is-wisdom-tooth" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૧. ડહાપણની દાઢ (Wisdom Tooth) શું છે અને શા માટે દુખાવો થાય છે?
              </h2>
              <p>
                ડહાપણની દાઢ એ આપણા જડબામાં સૌથી છેલ્લે આવતી ત્રીજી દાઢ (Third Molar) છે, જે સામાન્ય રીતે <strong>૧૭ થી ૨૫ વર્ષની ઉંમરે</strong> ફૂટે છે. આધુનિક માનવીના જડબાનું કદ નાનું હોવાને કારણે મોટાભાગના લોકોમાં આ દાઢને સંપૂર્ણ રીતે સીધી બહાર આવવા માટે પૂરતી જગ્યા મળતી નથી.
              </p>
              <p>
                જ્યારે જગ્યાના અભાવે દાઢ પેઢાની અંદર કે હાડકામાં ત્રાસી, આડી (Horizontal) કે અડધી ફસાઈ જાય છે, ત્યારે તેને <strong>ઇમ્પેક્ટેડ વિઝડમ ટૂથ (Impacted Wisdom Tooth)</strong> કહેવાય છે. આનાથી પેઢામાં સોજો (Pericoronitis), અસહ્ય દુખાવો, આસપાસના હાડકાનું ધોવાણ અને બાજુના સ્વસ્થ દાંતમાં સડો થવાનું જોખમ વધી જાય છે.
              </p>
            </section>

            {/* Section 2 */}
            <section id="signs-symptoms" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૨. ડહાપણની દાઢ કઢાવવાની જરૂર દર્શાવતા મુખ્ય લક્ષણો
              </h2>
              <p>
                જો તમને નીચે મુજબના કોઈપણ લક્ષણો જણાય, તો વિલંબ કર્યા વિના ઓરલ સર્જનની સલાહ લેવી જરૂરી છે:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <AlertCircle className="h-4 w-4 text-amber-600" /> જડબામાં તીવ્ર દુખાવો અને માથાનો દુખાવો
                  </div>
                  <p className="text-xs text-slate-600">જડબાના પાછળના ભાગમાં સતત દુખાવો રહેવો જે કાન, માથું અને ગળા સુધી ફેલાય છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <Activity className="h-4 w-4 text-red-600" /> પેઢામાં સોજો અને લોહી નીકળવું
                  </div>
                  <p className="text-xs text-slate-600">અડધી બહાર આવેલી દાઢ પરના પેઢામાં ખોરાકના કણો ભરાઈ જવાથી ઇન્ફેક્શન અને સોજો થાય છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <Shield className="h-4 w-4 text-[#0D9488]" /> મોં ખોલવામાં તકલીફ (ટ્રિસ્મસ)
                  </div>
                  <p className="text-xs text-slate-600">જડબાના સ્નાયુઓ જકડાઈ જવાને કારણે ખોરાક ચાવવામાં કે સામાન્ય મોં ખોલવામાં અસહ્ય દર્દ થાય છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#081C3A] text-sm">
                    <Heart className="h-4 w-4 text-purple-600" /> મોંમાંથી દુર્ગંધ અને ખરાબ સ્વાદ
                  </div>
                  <p className="text-xs text-slate-600">પાછળના ભાગે બ્રશ ન પહોંચી શકવાથી બેક્ટેરિયા જમા થાય છે અને સતત વાસ આવે છે.</p>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="piezo-technology" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૩. અદ્યતન અલ્ટ્રાસોનિક પિઝોસર્જરી (Piezosurgery) &amp; 3D CBCT ટેકનોલોજી
              </h2>
              <p>
                જૂની પરંપરાગત પદ્ધતિઓમાં રોટરી ડ્રિલનો ઉપયોગ થતો હતો, જેનાથી હાડકામાં ગરમી પેદા થતી અને સર્જરી પછી મોં પર ઘણો સોજો આવતો હતો. <strong>પટેલ ડેન્ટલ હોસ્પિટલ</strong> ખાતે ડૉ. વિપુલ પટેલ અદ્યતન <strong>Piezosurgery</strong> અને <strong>3D CBCT સ્કેન</strong> નો ઉપયોગ કરે છે.
              </p>
              <div className="p-5 rounded-2xl bg-teal-50/60 border border-teal-100 space-y-3">
                <h3 className="font-sans font-bold text-[#081C3A] text-sm sm:text-base">પિઝોસર્જરી ટેકનોલોજીના દર્દી માટે ફાયદા:</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span><strong>ચોક્કસ માઇક્રો કટીંગ:</strong> અલ્ટ્રાસોનિક તરંગો ફક્ત કઠણ હાડકાને અલગ કરે છે અને નજીકના નરમ સ્નાયુઓ તથા ચેતાઓ (Nerves) ને ૧૦૦% સુરક્ષિત રાખે છે.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span><strong>ચેતા (Nerve) ની સંપૂર્ણ સુરક્ષા:</strong> 3D CBCT સ્કેનિંગ દ્વારા જડબાની મુખ્ય નસની ચોક્કસ ઊંડાઈ જાણી શકાય છે, જેથી હોઠ સુન્ન થવાનું કોઈ જોખમ રહેતું નથી.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span><strong>ઓછો સોજો અને ઝડપી રિકવરી:</strong> અલ્ટ્રાસોનિક પદ્ધતિથી રક્તસ્રાવ નહિવત થાય છે અને સર્જરી પછી સોજો ૬૦% જેટલો ઓછો આવે છે.</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section id="step-by-step" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૪. દર્દ રહિત દાઢ કઢાવવાની ૫-તબક્કાની સારવાર પ્રક્રિયા
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">તબક્કો ૧: 3D CBCT &amp; ડિજિટલ OPG સ્કેનિંગ</h3>
                  <p className="text-xs sm:text-sm text-slate-600">દાઢના મૂળના વળાંક અને જડબાના હાડકાની સ્થિતિનું ડિજિટલ મશીન દ્વારા સચોટ મૂલ્યાંકન કરવામાં આવે છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">તબક્કો ૨: લોકલ એનેસ્થેસિયા (સંપૂર્ણ સુન્ન કરવું)</h3>
                  <p className="text-xs sm:text-sm text-slate-600">આધુનિક કોમ્પ્યુટરાઈઝ્ડ ઈન્જેક્શનથી સમગ્ર ભાગને સંપૂર્ણ દર્દ રહિત કરવામાં આવે છે જેથી દર્દીને જરાય દુખાવો થતો નથી.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">તબક્કો ૩: જેન્ટલ પિઝો બોન એક્સેસ</h3>
                  <p className="text-xs sm:text-sm text-slate-600">અલ્ટ્રાસોનિક પિઝો ટીપ્સ વડે પેઢાને નુકસાન પહોંચાડ્યા વિના દાઢની આસપાસનું હાડકું આરામથી મુક્ત કરવામાં આવે છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">તબક્કો ૪: માઇક્રો-સેક્શનિંગ અને દાઢ દૂર કરવી</h3>
                  <p className="text-xs sm:text-sm text-slate-600">જો દાઢ આડી ફસાયેલી હોય તો તેને નાના ટુકડાઓમાં વિભાજિત કરી હાડકા પર દબાણ આપ્યા વિના અલગ કરવામાં આવે છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">તબક્કો ૫: સોકેટ સફાઈ અને રિસોર્બેબલ ટાંકા</h3>
                  <p className="text-xs sm:text-sm text-slate-600">જગ્યાને એન્ટીસેપ્ટિકથી સાફ કરી જાતે ઓગળી જાય તેવા સોફ્ટ ટાંકા લેવામાં આવે છે જેને પાછળથી કઢાવવા પડતા નથી.</p>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section id="cost-rajkot" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૫. રાજકોટમાં ડહાપણની દાઢની સર્જરીનો વાસ્તવિક ખર્ચ (૨૦૨૭ દર પત્રક)
              </h2>
              <p>
                પટેલ ડેન્ટલ હોસ્પિટલમાં તમામ સારવારના દર સંપૂર્ણ પારદર્શક છે. કોઈ છૂપો ખર્ચ લેવામાં આવતો નથી:
              </p>
              
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#081C3A] text-white">
                    <tr>
                      <th className="p-3.5 sm:p-4 font-bold">સારવારનો પ્રકાર</th>
                      <th className="p-3.5 sm:p-4 font-bold">કેસની સ્થિતિ / જટિલતા</th>
                      <th className="p-3.5 sm:p-4 font-bold text-right">પટેલ ડેન્ટલ ચાર્જ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">પ્રાથમિક સ્પેશિયાલિસ્ટ તપાસ (Consultation)</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">ક્લિનિકલ તપાસ અને સલાહ</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">તદ્દન મફત (FREE)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">ડિજિટલ OPG / X-Ray</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">આખા મોંનો પેનોરેમિક ડિજિટલ એક્સ-રે</td>
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A] text-right">₹૫૦૦</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">સાદું એક્સટ્રેક્શન (Simple Extraction)</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">સંપૂર્ણ બહાર આવેલી સીધી દાઢ</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹૨,૦૦૦ થી શરૂ</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">સર્જિકલ ઇમ્પેક્ટેડ એક્સટ્રેક્શન</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">પેઢા કે હાડકામાં અડધી ફસાયેલી દાઢ</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹૩,૫૦૦ થી શરૂ</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">કોમ્પ્લેક્સ / પિઝો-આસિસ્ટેડ ઇમ્પેક્શન</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">સંપૂર્ણ આડી (Horizontal) કે ઊંડી ફસાયેલી દાઢ</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹૫,૦૦૦ થી શરૂ</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">બધી ૪ દાઢ એક જ સિટિંગમાં</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">એક સાથે ચારેય દાઢ કઢાવવાનું પેકેજ</td>
                      <td className="p-3.5 sm:p-4 font-black text-[#0D9488] text-right">₹૧૦,૦૦૦ થી શરૂ</td>
                    </tr>
                    <tr className="hover:bg-slate-50/70 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A]">જનરલ એનેસ્થેસિયા ડે-કેર સારવાર</td>
                      <td className="p-3.5 sm:p-4 text-slate-600">MD એનેસ્થેટિસ્ટ સાથે સંપૂર્ણ ઊંઘમાં સારવાર</td>
                      <td className="p-3.5 sm:p-4 font-bold text-[#081C3A] text-right">₹૨૫,૦૦૦ થી શરૂ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 6 */}
            <section id="recovery-timeline" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૬. દિવસ મુજબ રિકવરી ટાઈમલાઈન (સારવાર પછીના દિવસો)
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-100 space-y-1.5">
                  <div className="font-bold text-[#081C3A] text-sm sm:text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D9488] text-white text-xs font-black flex items-center justify-center">૧</span>
                    દિવસ ૧ (પ્રથમ ૨૪ કલાક): લોહી ગંઠાવવાની પ્રક્રિયા &amp; આરામ
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 pl-8 list-disc">
                    <li>મૂકેલા રૂના પૂમડા (Gauze) ને ૪૫ મિનિટ સુધી દાબી રાખો.</li>
                    <li>ગાલના બહારના ભાગે ૧૫ મિનિટના અંતરે બરફનો શેક કરો.</li>
                    <li><strong>જોરથી થૂંકવું નહીં, સ્ટ્રોથી પીવું નહીં અને ગરમ ખોરાક લેવો નહીં.</strong></li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-[#081C3A] text-sm sm:text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-600 text-white text-xs font-black flex items-center justify-center">૨</span>
                    દિવસ ૨ &ndash; ૩: સોજાનું નિયંત્રણ &amp; હૂંફાળા પાણીના કોગળા
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 pl-8 list-disc">
                    <li>૪૮ કલાક બાદ હળવા હૂંફાળા મીઠાવાળા પાણીથી કોગળા શરૂ કરો.</li>
                    <li>ડોક્ટરે સૂચવેલી દવાઓ નિયમિત લો અને નરમ ખોરાક ખાઓ.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <div className="font-bold text-[#081C3A] text-sm sm:text-base flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-600 text-white text-xs font-black flex items-center justify-center">૩</span>
                    દિવસ ૪ &ndash; ૭: સંપૂર્ણ રૂઝ અને સામાન્ય દિનચર્યા
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 pl-8 list-disc">
                    <li>સોજો અને સ્નાયુઓની જકડાઈ સંપૂર્ણ દૂર થઈ જાય છે.</li>
                    <li>ટાંકા આપમેળે ઓગળી જાય છે અને ધીમે ધીમે નિયમિત ખોરાક શરૂ કરી શકાય છે.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="diet-guide" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૭. સર્જરી પછી ખોરાકની માર્ગદર્શિકા: શું ખાવું અને શું ટાળવું
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-3">
                  <h3 className="font-bold text-emerald-900 text-sm sm:text-base flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-600" /> આ ખોરાક ખાઈ શકો (ફાયદાકારક)
                  </h3>
                  <ul className="text-xs sm:text-sm text-emerald-800 space-y-1.5 list-disc pl-5">
                    <li>પ્લેન આઈસ્ક્રીમ (ડ્રાયફ્રૂટ કે શંકુ વગર)</li>
                    <li>ઠંડુ દહીં, છાશ અને મિલ્કશેક (ચમચી વડે)</li>
                    <li>હૂંફાળો સૂપ, દાળ-ભાત અને ખીચડી</li>
                    <li>બાફેલા બટાકા અને કેળાની પેસ્ટ</li>
                    <li>દલિયા, ઓટ્સ અને મુલાયમ શીરો</li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-3">
                  <h3 className="font-bold text-rose-900 text-sm sm:text-base flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-rose-600" /> આ ખોરાક અને ટેવો સખત ટાળવી
                  </h3>
                  <ul className="text-xs sm:text-sm text-rose-800 space-y-1.5 list-disc pl-5">
                    <li><strong>સ્ટ્રો (Straw) નો ઉપયોગ:</strong> ખેંચાણથી લોહીનો ગઠ્ઠો નીકળી જાય છે.</li>
                    <li>તીખો, તળેલો અને વધુ પડતો ગરમ ખોરાક</li>
                    <li>કઠણ ફરસાણ, ચિપ્સ, સીંગદાણા, પોપકોર્ન</li>
                    <li>બી વાળા ફળો (ટામેટાં, સ્ટ્રોબેરી) જે ખાડામાં ફસાઈ શકે</li>
                    <li>બીડી, સિગારેટ, ગુટખા, પાન-મસાલા અને આલ્કોહોલ</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section id="prevent-dry-socket" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૮. ડ્રાય સોકેટ (Dry Socket) થી બચવાના સુવર્ણ નિયમો
              </h2>
              <p>
                <strong>ડ્રાય સોકેટ</strong> ત્યારે થાય છે જ્યારે દાઢ કઢાવ્યા પછી ખાડામાં જામેલો રક્ષણાત્મક લોહીનો ગઠ્ઠો અકાળે છૂટી જાય છે, જેનાથી હાડકું અને ચેતા ખુલ્લા પડી જાય છે. તેનાથી ત્રીજા કે ચોથા દિવસે અસહ્ય દુખાવો થાય છે.
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm">
                <p className="font-bold text-[#081C3A]">બચવાના નિયમો:</p>
                <p>૧. મોંમાં નેગેટિવ પ્રેશર પેદા ન કરો (સ્ટ્રો ન વાપરો, જોરથી થૂંકશો નહીં, ધૂમ્રપાન ન કરો).</p>
                <p>૨. ખાલી થયેલી જગ્યા પર જીભ કે આંગળી અડાડશો નહીં.</p>
                <p>૩. જો ૩-૪ દિવસ પછી અચાનક દુખાવો વધે, તો તરત જ પટેલ ડેન્ટલ હોસ્પિટલનો સંપર્ક કરો જ્યાં પેઇનલેસ મેડિકેટેડ ડ્રેસિંગ કરવામાં આવશે.</p>
              </div>
            </section>

            {/* Section 9 */}
            <section id="why-dr-vipul-patel" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૯. ડૉ. વિપુલ પટેલ અને પટેલ ડેન્ટલ હોસ્પિટલ શા માટે શ્રેષ્ઠ પસંદગી છે?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">૧૪+ વર્ષનો અનુભવ ધરાવતા ઓરલ સર્જન</h4>
                  <p className="text-xs text-slate-600">ડૉ. વિપુલ પટેલ (M.D.S., Master of Implantology USA) ૨૦૧૨ થી અત્યાર સુધીમાં ૪૫,૦૦૦+ થી વધુ દર્દીઓની સફળ સારવાર કરી ચૂક્યા છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">અત્યાધુનિક પિઝો ટેકનોલોજી</h4>
                  <p className="text-xs text-slate-600">હાડકાને ગરમ કર્યા વિના અલ્ટ્રાસોનિક તરંગોથી દર્દ રહિત સારવાર અને ઝડપી રિકવરીની ખાતરી.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">રાજકોટમાં ૨ અદ્યતન ક્લિનિક</h4>
                  <p className="text-xs text-slate-600">અમીન માર્ગ અને ગાયત્રીનગર રોડ ખાતે ઇન-હાઉસ 3D ડિજિટલ X-Ray અને જંતુમુક્ત સર્જિકલ થિયેટર.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <h4 className="font-bold text-[#081C3A] text-sm">૫૬૯+ 5-સ્ટાર દર્દી રિવ્યુઝ</h4>
                  <p className="text-xs text-slate-600">સૌરાષ્ટ્રમાં સર્વોચ્ચ ૪.૯/૫ ગુગલ રેટિંગ અને પારદર્શક સારવાર માટે દર્દીઓનો અતૂટ વિશ્વાસ.</p>
                </div>
              </div>
            </section>

            {/* Section 10 */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૧૦. ડહાપણની દાઢ કઢાવવા અંગે વારંવાર પૂછાતા પ્રશ્નો (FAQs)
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પ્રશ્ન ૧: શું દાઢ કઢાવતી વખતે દુખાવો થાય છે?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">ના. આધુનિક લોકલ એનેસ્થેસિયા અને પિઝોસર્જરીને કારણે સારવાર દરમિયાન દર્દીને જરાય દુખાવો થતો નથી, માત્ર હળવું દબાણ અનુભવાય છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પ્રશ્ન ૨: રાજકોટમાં દાઢ કઢાવવાનો ખર્ચ કેટલો થાય છે?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">પટેલ ડેન્ટલ હોસ્પિટલમાં સાદી દાઢ માટે ₹૨,૦૦૦ થી અને સર્જિકલ ઇમ્પેક્ટેડ દાઢ માટે ₹૩,૫૦૦ થી ₹૫,૦૦૦ સુધીનો ખર્ચ થાય છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પ્રશ્ન ૩: સર્જરીમાં કેટલો સમય લાગે છે?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">સાદી દાઢ માટે ૧૦ થી ૧૫ મિનિટ અને હાડકામાં ફસાયેલી દાઢ માટે ૨૦ થી ૩૫ મિનિટનો સમય લાગે છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પ્રશ્ન ૪: શું એક જ સાથે ચારેય દાઢ કઢાવી શકાય?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">હા. એક જ સિટિંગમાં બધી દાઢ કઢાવવી ખૂબ જ અનુકૂળ રહે છે કારણ કે તેનાથી રિકવરી પિરિયડ અને દવાનો કોર્સ એક જ વારમાં પૂરો થઈ જાય છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પ્રશ્ન ૫: સારવાર પછી નોકરી કે ઓફિસ ક્યારે જઈ શકાય?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">મોટાભાગના દર્દીઓ ૨૪ થી ૪૮ કલાકમાં પોતાની ઓફિસ કે કોલેજનું રૂટિન કામ શરૂ કરી શકે છે.</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પ્રશ્ન ૬: શું પટેલ ડેન્ટલ હોસ્પિટલમાં પ્રાથમિક તપાસ ફ્રી છે?</h3>
                  <p className="text-xs sm:text-sm text-slate-600">હા! પટેલ ડેન્ટલ હોસ્પિટલના બંને ક્લિનિક પર પ્રાથમિક કન્સલ્ટેશન તદ્દન ફ્રી (Free Consultation) છે.</p>
                </div>
              </div>
            </section>

            {/* Section 11: Call to Action */}
            <section id="consultation" className="scroll-mt-24 space-y-4 pt-4">
              <div className="bg-gradient-to-br from-[#081C3A] to-[#0D9488] text-white p-6 sm:p-8 rounded-3xl text-center space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase">
                  <Shield className="h-3.5 w-3.5 text-teal-300" /> પેઇનલેસ ઓરલ સર્જરી રાજકોટ
                </span>
                <h3 className="font-sans font-black text-xl sm:text-2xl lg:text-3xl tracking-tight">
                  ડહાપણની દાઢના અસહ્ય દુખાવાથી પરેશાન છો? આજે જ મુક્તિ મેળવો!
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                  ડૉ. વિપુલ પટેલ (M.D.S. ઓરલ એન્ડ મેક્સિલોફેસિયલ સર્જન) સાથે અમીન માર્ગ અથવા ગાયત્રીનગર શાખા પર <strong>ફ્રી કન્સલ્ટેશન</strong> બુક કરો.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href="tel:+919428224884"
                    className="inline-flex items-center gap-2 bg-white text-[#081C3A] hover:bg-slate-100 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <Phone className="h-4 w-4 text-[#0D9488]" /> કોલ કરો: +91 94282 24884
                  </a>
                  <a
                    href={getWhatsAppUrl('Wisdom Tooth Removal Consultation')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    <MessageSquare className="h-4 w-4" /> વ્હોટ્સએપ પર પૂછપરછ કરો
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> ડેન્ટલ કેર
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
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
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed text-left">
            
            {/* Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <p>
                Many people feel anxious when they hear they need a root canal, but modern endodontic techniques have made the procedure as routine and comfortable as getting a standard filling. In fact, root canal treatment (RCT) is the most effective way to eliminate severe tooth pain, stop infection, and save your natural tooth from extraction.
              </p>
              <p>
                If you are experiencing toothache or have been advised to get root canal treatment in Rajkot, this complete guide explains why RCT is needed, how the procedure works step by step, recovery timelines, and aftercare. You can also explore our specialized <a href="/services/root-canal-treatment/" className="text-[#0D9488] font-bold hover:underline">root canal treatment service</a>, protective <a href="/services/crowns-bridges/" className="text-[#0D9488] font-bold hover:underline">crowns and bridges</a>, or alternative <a href="/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">dental implants</a>.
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
                Serving patients across Rajkot since 2012, Patel Dental Hospital provides modern, comfortable endodontic care led by Dr. Vipul Patel and Dr. Kinjal Patel. You can also browse <a href="/services/" className="text-[#0D9488] font-bold hover:underline">all services</a> or contact us via our <a href="/contact/" className="text-[#0D9488] font-bold hover:underline">contact page</a>.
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> ઓર્થોડોન્ટિક્સ
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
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
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed text-left">
            
            {/* Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <p>
                Crooked, crowded, or spaced teeth can affect both your smile and your oral health. While traditional braces have long been the conventional option, clear aligners have become one of the most popular orthodontic treatments for patients seeking a discreet, comfortable way to straighten their teeth.
              </p>
              <p>
                If you are considering dental aligners treatment in Rajkot, this comprehensive guide covers the treatment process, timeline, suitability, costs, and daily care essentials. You can also explore our dedicated <a href="/services/invisible-aligners/" className="text-[#0D9488] font-bold hover:underline">invisible aligners service</a> or compare options with our <a href="/services/braces-treatment/" className="text-[#0D9488] font-bold hover:underline">braces treatment page</a>.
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
                To learn if you are a candidate for clear aligners, visit Patel Dental Hospital for a digital smile assessment led by Dr. Vipul Patel and Dr. Kinjal Patel. You can also browse <a href="/services/" className="text-[#0D9488] font-bold hover:underline">all services</a> or reach out via our <a href="/contact/" className="text-[#0D9488] font-bold hover:underline">contact page</a>.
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> ડેન્ટલ કેર
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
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
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed text-left">
            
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
                    Clinical experience matters, especially for specialized procedures like <a href="/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">Dental Implants</a>, <a href="/services/root-canal-treatment/" className="text-[#0D9488] font-bold hover:underline">Root Canal Treatment</a>, or <a href="/services/invisible-aligners/" className="text-[#0D9488] font-bold hover:underline">Invisible Aligners</a>. Ask how frequently the clinic performs your required treatment.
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
                <li><strong><a href="/services/" className="text-[#0D9488] font-bold hover:underline">Comprehensive Dental Services</a>:</strong> From routine check-ups and root canals to dental implants and aligners under one roof.</li>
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
                <p><strong>Appointments / Inquiries:</strong> <a href="tel:+919510397046" className="text-[#0D9488] font-bold hover:underline">+91 95103 97046</a> · <a href="/contact/" className="text-[#0D9488] font-bold hover:underline">Contact Patel Dental Hospital</a></p>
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> ડેન્ટલ ઈમ્પ્લાન્ટ
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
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
          <div className="prose prose-teal max-w-none text-slate-600 space-y-8 font-sans font-medium text-sm sm:text-base leading-relaxed text-left">
            
            {/* Section 1: Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                1. Introduction
              </h2>
              <p>
                If you're searching for dental implant cost in Rajkot, you're not alone. Many patients want to understand what affects the price before making a decision. At Patel Dental Hospital, we believe in transparent pricing and helping you make an informed choice.
              </p>
              <p>
                In this guide, we'll break down everything you need to know about dental implant pricing in Rajkot. Explore our comprehensive <a href="/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">dental implants service</a> or browse <a href="/services/" className="text-[#0D9488] font-bold hover:underline">all services</a> to learn more about our complete oral care solutions.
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
                The first step in implant treatment is a comprehensive clinical examination, including digital X-rays and 3D scans, to assess your jawbone and discuss suitable options. Also, if you ever need other restorative procedures like <a href="/services/root-canal-treatment/" className="text-[#0D9488] font-bold hover:underline">root canal treatment</a>, our experts are here to assist you.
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> ડેન્ટલ ઈમ્પ્લાન્ટ
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
              રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટ: ટ્રીટમેન્ટ, ફાયદા અને ખર્ચની સંપૂર્ણ માર્ગદર્શિકા
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 8 ઓગસ્ટ 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 6 મિનિટનો સમય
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> વિષયસૂચિ
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#intro" className="hover:underline flex items-center gap-1">૧. પ્રસ્તાવના <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#what-are" className="hover:underline flex items-center gap-1">૨. ડેન્ટલ ઈમ્પ્લાન્ટ શું છે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#who-can" className="hover:underline flex items-center gap-1">૩. ડેન્ટલ ઈમ્પ્લાન્ટ કોણ કરાવી શકે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#benefits" className="hover:underline flex items-center gap-1">૪. ડેન્ટલ ઈમ્પ્લાન્ટના ફાયદા <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#process" className="hover:underline flex items-center gap-1">૫. ડેન્ટલ ઈમ્પ્લાન્ટ ટ્રીટમેન્ટ પ્રક્રિયા <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#how-long" className="hover:underline flex items-center gap-1">૬. તેમાં કેટલો સમય લાગે છે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#cost" className="hover:underline flex items-center gap-1">૭. રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટનો ખર્ચ <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#aftercare" className="hover:underline flex items-center gap-1">૮. ઈમ્પ્લાન્ટ પછીની સંભાળ <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#why-choose" className="hover:underline flex items-center gap-1">૯. શા માટે પટેલ ડેન્ટલ હોસ્પિટલ પસંદ કરવી <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#faq" className="hover:underline flex items-center gap-1">૧૦. વારંવાર પૂછાતા પ્રશ્નો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-700 space-y-8 font-sans font-semibold text-sm sm:text-base leading-relaxed text-left">
            
            {/* Section 1: Introduction */}
            <section id="intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૧. પ્રસ્તાવના
              </h2>
              <p>
                ગુમ થયેલા દાંત માત્ર તમારા સ્મિતના દેખાવને જ નહીં, પરંતુ તમારી ચાવવાની ક્ષમતા, વાણી અને લાંબા ગાળાના મૌખિક સ્વાસ્થ્યના માળખાને પણ અસર કરી શકે છે. દાયકાઓથી ચોકઠાં (dentures) કે પરંપરાગત બ્રિજ જેવા ઉપાયો સામાન્ય રહ્યા છે, પરંતુ આધુનિક દંત ચિકિત્સા એક અત્યંત ટકાઉ અને લાંબા ગાળાનો વિકલ્પ પ્રદાન કરે છે: <strong>ડેન્ટલ ઈમ્પ્લાન્ટ</strong>.
              </p>
              <p>
                ડેન્ટલ ઈમ્પ્લાન્ટે રિસ્ટોરેટિવ ડેન્ટિસ્ટ્રીમાં ક્રાંતિ લાવી છે. તેઓ તમારા કુદરતી દાંત જેવા જ દેખાય છે, કાર્ય કરે છે અને અનુભવાય છે, જે મૌખિક સ્વાસ્થ્ય અને દર્દીના આત્મવિશ્વાસ બંનેને પુનઃસ્થાપિત કરે છે. જો તમે એક કે તેથી વધુ ગુમ થયેલા દાંત બદલવાનું વિચારી રહ્યા છો, તો અમારી અદ્યતન <a href="/services/dental-implants/" className="text-[#0D9488] font-bold hover:underline">ડેન્ટલ ઈમ્પ્લાન્ટ સારવાર</a> એ સંપૂર્ણ અને સ્વસ્થ સ્મિત પાછું મેળવવાનું પ્રથમ પગલું છે.
              </p>
            </section>

            {/* Section 2: What Are Dental Implants? */}
            <section id="what-are" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૨. ડેન્ટલ ઈમ્પ્લાન્ટ શું છે?
              </h2>
              <p>
                ડેન્ટલ ઈમ્પ્લાન્ટ એ મૂળભૂત રીતે બાયો-કમ્પેટિબલ (જૈવ-અનુકૂળ) કૃત્રિમ મૂળ છે જે જડબાના હાડકામાં સુરક્ષિત રીતે ફિટ કરવામાં આવે છે. તે કૃત્રિમ દાંત બેસાડવા માટે મજબૂત અને લાંબા ગાળાનો પાયો પૂરો પાડે છે. અન્ય દાંત બદલવાના વિકલ્પોથી વિપરીત, ડેન્ટલ ઈમ્પ્લાન્ટમાં ત્રણ મુખ્ય ઘટકો હોય છે:
              </p>
              <ul className="space-y-3 pl-4 list-disc text-slate-700">
                <li>
                  <strong className="text-[#081C3A]">ડેન્ટલ ઈમ્પ્લાન્ટ (ધ પોસ્ટ):</strong> મેડિકલ-ગ્રેડ ટાઇટેનિયમથી બનેલો એક નાનો સ્ક્રૂ જેવો ભાગ. તેને સર્જિકલ પ્રક્રિયા દ્વારા જડબાના હાડકામાં બેસાડવામાં આવે છે, જે રૂઝ આવવાના સમયગાળા દરમિયાન કુદરતી હાડકા સાથે મજબૂતીથી જોડાઈ (integrate) જાય છે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">એબ્યુટમેન્ટ (Abutment):</strong> ટાઇટેનિયમ પોસ્ટની ઉપર ફીટ કરવામાં આવતો કનેક્ટર ભાગ છે. તેનું મુખ્ય કામ કાયમી કૃત્રિમ દાંતના ક્રાઉનને તેની જગ્યાએ મજબૂતીથી પકડી રાખવાનું છે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">ડેન્ટલ ક્રાઉન (Dental Crown):</strong> બહાર દેખાતો, ખાસ ડિઝાઇન કરેલો કૃત્રિમ દાંત જે તમારા આજુબાજુના કુદરતી દાંતના રંગ સાથે સુસંગત હોય છે, જે સંપૂર્ણ દેખાવ અને ચાવવાની ક્ષમતા પુનઃસ્થાપિત કરે છે.
                </li>
              </ul>
            </section>

            {/* Section 3: Who Can Consider Dental Implants? */}
            <section id="who-can" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૩. ડેન્ટલ ઈમ્પ્લાન્ટ કોણ કરાવી શકે?
              </h2>
              <p>
                સડો, પેઢાના રોગ અથવા ઇજાને કારણે એક કે તેથી વધુ દાંત ગુમાવનાર ગુજરાતના ઘણા પુખ્ત દર્દીઓ માટે ડેન્ટલ ઈમ્પ્લાન્ટ યોગ્ય છે. અમારી અત્યાધુનિક હોસ્પિટલ ખાતે, રાજકોટના નિષ્ણાત ડેન્ટિસ્ટ તમારા સ્વાસ્થ્યનું મૂલ્યાંકન કરશે. તેની યોગ્યતા કેટલાક મુખ્ય તબીબી અને શારીરિક પરિબળો પર આધારિત છે:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">મૌખિક અને જડબાના હાડકાનું સ્વાસ્થ્ય</h3>
                  <p className="text-xs text-slate-500 leading-normal">
                    ટાઇટેનિયમ પોસ્ટને સપોર્ટ આપવા માટે દર્દીના પેઢા સ્વસ્થ હોવા જોઈએ અને જડબાના હાડકાની ઘનતા પૂરતી હોવી જોઈએ. જો હાડકાનો ઘસારો થયો હોય, તો રાજકોટના અમારા ડેન્ટલ સ્પેશિયાલિસ્ટ બોન ગ્રાફ્ટ (હાડકાનું કલમ બનાવવું) ની ભલામણ કરી શકે છે.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">સામાન્ય શારીરિક સ્વાસ્થ્ય</h3>
                  <p className="text-xs text-slate-500 leading-normal">
                    ડાયાબિટીસ જેવી લાંબી બીમારીઓ નિયંત્રણમાં હોવી જોઈએ. પટેલ ડેન્ટલ હોસ્પિટલ ખાતે વ્યાવસાયિક ક્લિનિકલ મૂલ્યાંકન રાજકોટમાં આ અદ્યતન ડેન્ટલ ટ્રીટમેન્ટ માટે તમારી પાત્રતા નક્કી કરે છે.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Benefits of Dental Implants */}
            <section id="benefits" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૪. ડેન્ટલ ઈમ્પ્લાન્ટના ફાયદા
              </h2>
              <p>
                વૈકલ્પિક રિસ્ટોરેટિવ ડેન્ટલ પ્રક્રિયાઓની સરખામણીમાં ડેન્ટલ ઈમ્પ્લાન્ટ પસંદ કરવાથી ઘણા લાંબા ગાળાના સ્વાસ્થ્ય અને ક્લિનિકલ ફાયદા મળે છે:
              </p>
              <div className="space-y-2.5 my-3">
                {[
                  { title: "કુદરતી દેખાવ અને સ્મિત", desc: "આજુબાજુના દાંતના આકાર, રંગ અને ચમક સાથે સંપૂર્ણ રીતે મેળ ખાય તે રીતે તૈયાર કરાય છે." },
                  { title: "ચાવવાની અને બટકું ભરવાની ક્ષમતામાં સુધારો", desc: "હાડકામાં મજબૂતીથી જકડાયેલા હોવાથી, તમે સખત અને કડક ખોરાક પણ આરામથી ખાઈ શકો છો." },
                  { title: "વાણીમાં સ્પષ્ટતા", desc: "ઢીલા ચોકઠાની જેમ લપસી જવાને બદલે, ઈમ્પ્લાન્ટ એકદમ સ્થિર રહે છે, જેનાથી બોલવામાં કોઈ તકલીફ પડતી નથી." },
                  { title: "લાંબા ગાળાનો ઉકેલ", desc: "યોગ્ય નિયમિત કાળજી સાથે અત્યંત ટકાઉ અને લાંબા ગાળાના રિસ્ટોરેટિવ સોલ્યુશન તરીકે ડિઝાઇન કરાયેલ છે." },
                  { title: "આત્મવિશ્વાસ પુનઃસ્થાપિત કરવામાં મદદરૂપ", desc: "દર્દીઓને દાંત ગુમ થવાની ચિંતા કર્યા વિના મુક્તપણે હસવા, રમવા અને વાતચીત કરવાની મંજૂરી આપે છે." },
                  { title: "આજુબાજુના સ્વસ્થ દાંતનું રક્ષણ", desc: "પરંપરાગત બ્રિજની જેમ આજુબાજુના સ્વસ્થ દાંતને ઘસવાની કે તેને નાની કરવાની જરૂર પડતી નથી." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <CheckCircle className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#081C3A] block text-sm sm:text-base">{item.title}</strong>
                      <span className="text-xs sm:text-sm text-slate-500 font-medium">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Dental Implant Treatment Process */}
            <section id="process" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૫. ડેન્ટલ ઈમ્પ્લાન્ટ ટ્રીટમેન્ટ પ્રક્રિયા
              </h2>
              <p>
                ડેન્ટલ ઈમ્પ્લાન્ટ ટ્રીટમેન્ટ એ એક ચોક્કસ અને મલ્ટી-સ્ટેપ ક્લિનિકલ પ્રક્રિયા છે જે માળખાકીય સુરક્ષા અને કુદરતી દેખાવને ધ્યાનમાં રાખીને બનાવવામાં આવી છે:
              </p>
              <div className="relative border-l-2 border-teal-100 pl-6 ml-3 space-y-6">
                {[
                  { step: "પગલું ૧", title: "પરામર્શ અને તપાસ", desc: "તમારા દાંત, જડબાના હાડકાના સ્વાસ્થ્ય અને તબીબી ઇતિહાસનું વ્યાપક પ્રારંભિક ક્લિનિકલ મૂલ્યાંકન." },
                  { step: "પગલું ૨", title: "ડિજિટલ સ્કેન અને 3D એક્સ-રે", desc: "હાડકાના બંધારણનું સચોટ મૂલ્યાંકન કરવા અને એનાટોમિકલ નર્વ પાથને સુરક્ષિત રીતે નકશા બનાવવા માટે હાઇ-રિઝોલ્યુશન 3D CBCT ઇમેજિંગ." },
                  { step: "પગલું ૩", title: "ટ્રીટમેન્ટ પ્લાનિંગ", desc: "તમારી ચોક્કસ જડબાની શરીરરચનાને અનુરૂપ કસ્ટમાઇઝ્ડ કમ્પ્યુટર-ગાઇડેડ સર્જિકલ ટેમ્પલેટ ડિઝાઇન કરવું." },
                  { step: "પગલું ૪", title: "ઈમ્પ્લાન્ટ બેસાડવું", desc: "હાડકામાં ટાઇટેનિયમ પોસ્ટને ચોક્કસ રીતે ગોઠવવા માટે સ્થાનિક એનેસ્થેસિયા (local anesthesia) હેઠળ કરવામાં આવતી નાની સર્જિકલ પ્રક્રિયા." },
                  { step: "પગલું ૫", title: "રૂઝ અને જોડાણ", desc: "ઓસીઓઈન્ટીગ્રેશન (osseointegration) નામની પ્રક્રિયા, જેમાં કેટલાક અઠવાડિયાથી મહિનાઓનો સમય લાગે છે, જ્યાં હાડકું કુદરતી રીતે ટાઇટેનિયમ પોસ્ટ સાથે જોડાઈ જાય છે." },
                  { step: "પગલું ૬", title: "ક્રાઉન બેસાડવું", desc: "એકવાર જોડાણ પૂર્ણ થઈ જાય પછી, એક કસ્ટમ ડેન્ટલ ક્રાઉન બનાવવામાં આવે છે અને ઈમ્પ્લાન્ટ એબ્યુટમેન્ટ પર સુરક્ષિત રીતે માઉન્ટ કરવામાં આવે છે." },
                  { step: "પગલું ૭", title: "ફોલો-અપ અને કાળજી", desc: "ક્લિનિકલ રૂઝ, પેઢાના જોડાણ અને લાંબા ગાળાની સુરક્ષા જાળવવા માટે નિયમિત પોસ્ટ-ટ્રીટમેન્ટ મૂલ્યાંકન." }
                ].map((step, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] top-1 h-3.5 w-3.5 bg-white border-2 border-[#0D9488] rounded-full flex items-center justify-center">
                      <div className="h-1.5 w-1.5 bg-[#0D9488] rounded-full" />
                    </div>
                    <span className="text-[10px] font-black text-[#0D9488] uppercase tracking-widest">{step.step}</span>
                    <h3 className="font-bold text-sm sm:text-base text-[#081C3A] leading-tight mb-1">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: How Long Does Dental Implant Treatment Take? */}
            <section id="how-long" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૬. તેમાં કેટલો સમય લાગે છે?
              </h2>
              <p>
                ટ્રીટમેન્ટનો સમયગાળો દર્દીની વ્યક્તિગત સ્થિતિ, ઈમ્પ્લાન્ટની સંખ્યા, જડબાના હાડકાની ઘનતા, રૂઝ આવવાનો દર અને સારવાર યોજનાની જટિલતાને આધારે નોંધપાત્ર રીતે બદલાય છે.
              </p>
              <p>
                સામાન્ય રીતે, આખી પ્રક્રિયામાં ૩ થી ૬ મહિનાનો સમય લાગી શકે છે. જે કિસ્સાઓમાં હાડકાની ઘનતા ઓછી હોય અને પ્લેસમેન્ટ પહેલાં બોન ગ્રાફ્ટિંગ જરૂરી હોય, ત્યાં સંપૂર્ણ સુરક્ષા અને માળખાકીય અખંડિતતા સુનિશ્ચિત કરવા માટે પ્રક્રિયામાં વધુ સમય લાગી શકે છે. આનાથી વિપરીત, અમુક ચોક્કસ કિસ્સાઓમાં તાત્કાલિક લોડિંગ (immediate-loading) ના ઉકેલો પણ ઉપલબ્ધ હોઈ શકે છે. તમારા ડેન્ટલ સર્જન તમારા ક્લિનિકલ સ્કેનના આધારે એક વાસ્તવિક અને સચોટ સમયરેખા આપશે.
              </p>
            </section>

            {/* Section 7: Dental Implant Cost in Rajkot */}
            <section id="cost" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૭. રાજકોટમાં ડેન્ટલ ઈમ્પ્લાન્ટનો ખર્ચ
              </h2>
              <div className="p-4 sm:p-5 bg-teal-50/50 border border-teal-100/70 rounded-2xl flex gap-3.5 items-start">
                <AlertCircle className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h3 className="font-bold text-[#081C3A] text-sm sm:text-base">પરામર્શ પછી વ્યક્તિગત કિંમત નક્કી કરવી</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    ઇમ્પ્લાન્ટ સિસ્ટમ, ઇમ્પ્લાન્ટની સંખ્યા, ક્રાઉનનો પ્રકાર, હાડકાની સ્થિતિ અને વ્યક્તિગત સારવારની જરૂરિયાતોને આધારે સારવારનો ખર્ચ બદલાય છે. વિગતવાર ક્લિનિકલ એપોઇન્ટમેન્ટ અને પરામર્શ પછી વ્યક્તિગત અંદાજ પ્રદાન કરવામાં આવે છે.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8: Dental Implant Aftercare */}
            <section id="aftercare" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૮. ઈમ્પ્લાન્ટ પછીની સંભાળ
              </h2>
              <p>
                તમારા ડેન્ટલ ઈમ્પ્લાન્ટની લાંબા ગાળાની સફળતા અને ટકાઉપણું સુનિશ્ચિત કરવા માટે યોગ્ય જાળવણી જરૂરી છે. દર્દીઓએ નીચે મુજબની કાળજી લેવી જોઈએ:
              </p>
              <ul className="space-y-2.5 pl-4 list-disc text-slate-700 text-xs sm:text-sm">
                <li>
                  <strong className="text-[#081C3A]">મૌખિક સ્વચ્છતા જાળવો:</strong> દિવસમાં બે વાર સોફ્ટ બ્રિસ્ટલવાળા ટૂથબ્રશથી બ્રશ કરો, નિયમિત ફ્લોસ કરો અને આસપાસના પેઢાને સ્વચ્છ રાખવા માટે નોન-એબ્રેસિવ (ઘસારો ન કરનારી) ટૂથપેસ્ટનો ઉપયોગ કરો.
                </li>
                <li>
                  <strong className="text-[#081C3A]">ડેન્ટિસ્ટની સૂચનાઓનું પાલન કરો:</strong> સર્જિકલ પ્લેસમેન્ટ પછી તરત જ ભલામણ કરેલ કોઈપણ આહાર માર્ગદર્શિકા અથવા અસ્થાયી નરમ ખોરાક (soft-food) ખાવાના નિયમોનું ચુસ્તપણે પાલન કરો.
                </li>
                <li>
                  <strong className="text-[#081C3A]">ફોલો-અપ એપોઇન્ટમેન્ટ્સમાં હાજર રહો:</strong> તમામ નિર્ધારિત પોસ્ટ-ઓપ ચેકઅપ્સ ચાલુ રાખો જેથી અમારી ક્લિનિકલ ટીમ જોડાણની પ્રગતિ અને પેઢાના સ્વાસ્થ્યનું મૂલ્યાંકન કરી શકે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">ધૂમ્રપાન ટાળો:</strong> તમાકુનો ઉપયોગ હાડકાના રૂઝ આવવાને નોંધપાત્ર રીતે અવરોધે છે અને ડેન્ટલ ઈમ્પ્લાન્ટના લાંબા ગાળાના સફળતાના દરને ઘટાડે છે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">કોઈપણ સમસ્યા વિશે જણાવો:</strong> જો તમને અસામાન્ય દુખાવો થાય, અચાનક સોજો આવી જાય, અથવા ઈમ્પ્લાન્ટ હલતું હોય તેવું લાગે, તો તરત જ ડેન્ટલ ટીમનો સંપર્ક કરો.
                </li>
              </ul>
            </section>

            {/* Section 9: Why Choose Patel Dental Hospital for Dental Implants? */}
            <section id="why-choose" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૯. શા માટે પટેલ ડેન્ટલ હોસ્પિટલ પસંદ કરવી
              </h2>
              <p>
                પટેલ ડેન્ટલ હોસ્પિટલ, રાજકોટ ખાતે, અમે આરામદાયક અને અત્યંત સચોટ ડેન્ટલ ઈમ્પ્લાન્ટ સારવાર આપવા માટે કડક ક્લિનિકલ ધોરણો અને અત્યાધુનિક ડાયગ્નોસ્ટિક પ્રોટોકોલનું પાલન કરીએ છીએ:
              </p>
              <ul className="space-y-2.5 pl-4 list-disc text-slate-700 text-xs sm:text-sm">
                <li>
                  <strong className="text-[#081C3A]">૧૪+ વર્ષની ક્લિનિકલ કુશળતા:</strong> ડૉ. વિપુલ પટેલના નેતૃત્વ હેઠળ, અમારી અનુભવી સર્જિકલ ટીમે આંતરરાષ્ટ્રીય માર્ગદર્શિકાનું પાલન કરીને હજારો ઈમ્પ્લાન્ટ સફળતાપૂર્વક બેસાડ્યા છે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">ઇન-હાઉસ 3D CBCT ઇમેજિંગ:</strong> અમે અમારા ક્લિનિકમાં જ અત્યંત અદ્યતન, ઓછી રેડિયેશનવાળી કોન બીમ કમ્પ્યુટેડ ટોમોગ્રાફી (CBCT) નો ઉપયોગ કરીએ છીએ, જે થર્ડ-પાર્ટી લેબના વિલંબ વિના ચોક્કસ બોન મેપિંગ અને ટ્રીટમેન્ટ પ્લાનિંગ કરવાની મંજૂરી આપે છે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">યુએસએ-સ્ટાન્ડર્ડ વંધ્યીકરણ (Sterilization):</strong> દર્દીની સુરક્ષા મેડિકલ-ગ્રેડ ક્લાસ B વેક્યુમ ઓટોક્લેવ્સ, UV-C આઇસોલેશન કેબિનેટ્સ અને કડક ક્લિનિકલ હાઇજીન પ્રોટોકોલ દ્વારા સુનિશ્ચિત કરવામાં આવે છે.
                </li>
                <li>
                  <strong className="text-[#081C3A]">પ્રીમિયમ બાયો-કમ્પેટિબલ સિસ્ટમ્સ:</strong> અમે પ્રીમિયમ બાયો-કમ્પેટિબલ ટાઇટેનિયમ અને ઝિર્કોનિયા મટિરિયલ્સમાંથી બનેલી આંતરરાષ્ટ્રીય સ્તરે સ્વીકૃત અને સંશોધન કરેલી ઈમ્પ્લાન્ટ સિસ્ટમ્સનો જ ઉપયોગ કરીએ છીએ.
                </li>
              </ul>
            </section>

            {/* Section 10: Frequently Asked Questions */}
            <section id="faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૧૦. વારંવાર પૂછાતા પ્રશ્નો
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "શું ડેન્ટલ ઈમ્પ્લાન્ટ દરમિયાન દુખાવો થાય છે?",
                    a: "ઈમ્પ્લાન્ટ બેસાડવાની પ્રક્રિયા સ્થાનિક એનેસ્થેસિયા (local anesthesia) હેઠળ કરવામાં આવે છે, જેનો અર્થ છે કે સર્જરી દરમિયાન તમને નહિવત અથવા બિલકુલ દુખાવો થતો નથી. સારવાર પછીના થોડા દિવસો સુધી સામાન્ય દુખાવો અથવા સોજો હોઈ શકે છે, જેને નિયમિત પેઇન કિલર દવાઓ દ્વારા સરળતાથી નિયંત્રિત કરી શકાય છે."
                  },
                  {
                    q: "ડેન્ટલ ઈમ્પ્લાન્ટ કેટલો સમય ચાલે છે?",
                    a: "ઘરે યોગ્ય સફાઈ, નિયમિત ફ્લોસિંગ, ડેન્ટલ ચેકઅપ અને ક્લિનિંગ સાથે, ડેન્ટલ ઈમ્પ્લાન્ટ લાંબા સમય સુધી સાથ આપતું સોલ્યુશન બની શકે છે."
                  },
                  {
                    q: "શું કોઈ પણ વ્યક્તિ ડેન્ટલ ઈમ્પ્લાન્ટ કરાવી શકે છે?",
                    a: "હાડકાની યોગ્ય ઘનતા ધરાવતા મોટાભાગના સ્વસ્થ પુખ્ત દર્દીઓ આ સારવાર કરાવી શકે છે. સંપૂર્ણ સલામતી નક્કી કરવા માટે ક્લિનિકલ ચેકઅપ, 3D CBCT સ્કેન અને સામાન્ય સ્વાસ્થ્યની તપાસ જરૂરી છે."
                  },
                  {
                    q: "સારવારમાં કેટલો સમય લાગે છે?",
                    a: "સમયગાળો ૩ થી ૬ મહિનાનો હોય છે. આ સમયગાળો કાયમી ક્રાઉન બેસાડતા પહેલાં ઈમ્પ્લાન્ટ પોસ્ટને હાડકા સાથે મજબૂતીથી જોડાવા (osseointegration) માટે જરૂરી છે."
                  },
                  {
                    q: "શું ડેન્ટલ ઈમ્પ્લાન્ટ કુદરતી દેખાય છે?",
                    a: "હા. દરેક ક્રાઉન અમારી લેબમાં તમારા કુદરતી દાંતના ચોક્કસ આકાર, કલર શેડ અને ચમક સાથે મેળ ખાય તે રીતે કસ્ટમાઇઝ કરવામાં આવે છે, જેથી તે બિલકુલ કુદરતી લાગે છે."
                  },
                  {
                    q: "ડેન્ટલ ઈમ્પ્લાન્ટ મારા માટે યોગ્ય છે કે નહીં તે કેવી રીતે જાણી શકાય?",
                    a: "સૌથી શ્રેષ્ઠ રસ્તો એ છે કે તમે પરામર્શ (consultation) માટે એપોઇન્ટમેન્ટ બુક કરો. અમારી ક્લિનિકલ ટીમ તપાસ કરી તમારા જડબાના સ્વાસ્થ્યનું મૂલ્યાંકન કરશે અને યોગ્ય સારવારનો પ્લાન આપશે."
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
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed font-sans">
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
              તમારું સ્મિત પુનઃસ્થાપિત કરવા તૈયાર છો?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-semibold">
              તમારા ડેન્ટલ ઈમ્પ્લાન્ટ સારવારના વિકલ્પોની ચર્ચા કરવા માટે પટેલ ડેન્ટલ હોસ્પિટલ સાથે પરામર્શ બુક કરો.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Dental Implants')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
              >
                ફ્રી પરામર્શ બુક કરો
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book a free consultation for Dental Implants. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
              >
                <Phone className="h-4 w-4" /> અમને વ્હોટ્સએપ કરો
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> ઓર્થોડોન્ટિક્સ
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
              બ્રેસીસ વિરુદ્ધ ક્લિયર એલાઈનર્સ: રાજકોટમાં ખર્ચ અને પરિણામો
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 1 ઓગસ્ટ 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 5 મિનિટનો સમય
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> વિષયસૂચિ
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#braces-intro" className="hover:underline flex items-center gap-1">૧. પ્રસ્તાવના <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#traditional-braces" className="hover:underline flex items-center gap-1">૨. પરંપરાગત બ્રેસીસને સમજીએ <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#clear-aligners" className="hover:underline flex items-center gap-1">૩. ક્લિયર એલાઈનર્સ શું છે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#comparison-factors" className="hover:underline flex items-center gap-1">૪. સરખામણી માટેના મુખ્ય પરિબળો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#decision-guide" className="hover:underline flex items-center gap-1">૫. તમારા માટે કયો વિકલ્પ શ્રેષ્ઠ છે? <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#ortho-care" className="hover:underline flex items-center gap-1">૬. ઓર્થોડોન્ટિક સારવાર <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#braces-faq" className="hover:underline flex items-center gap-1">૭. વારંવાર પૂછાતા પ્રશ્નો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-700 space-y-8 font-sans font-semibold text-sm sm:text-base leading-relaxed text-left">
            
            {/* Section 1: Introduction */}
            <section id="braces-intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૧. પ્રસ્તાવના
              </h2>
              <p>
                સીધા અને સ્વસ્થ દાંત તમારા આત્મવિશ્વાસ અને ઓર્થોડોન્ટિક સ્વાસ્થ્ય માટે અદભૂત કામ કરે છે. વર્ષોથી ઓર્થોડોન્ટિક સારવાર નોંધપાત્ર રીતે અદ્યતન બની છે, જે દર્દીઓને પહેલાં કરતાં વધુ વિકલ્પો આપે છે. જો તમે વાંકાચૂંકા, ગીચ અથવા ખાલી જગ્યાવાળા દાંતને સીધા કરવા માંગો છો, તો સામાન્ય રીતે બે મુખ્ય ઉકેલો આવે છે: <strong>પરંપરાગત બ્રેસીસ</strong> અને <strong>ક્લિયર એલાઈનર્સ</strong>.
              </p>
              <p>
                આ બંને પદ્ધતિઓ તમારા દાંતને સુરક્ષિત અને ધીમે-ધીમે યોગ્ય સ્થાને ખસેડવા માટે બનાવવામાં આવી છે. જો તમે રાજકોટમાં ઓર્થોડોન્ટિક બ્રેસીસ સારવાર અથવા આધુનિક ક્લિયર એલાઈનર્સ શોધી રહ્યા છો, તો તમારા માટે યોગ્ય પસંદગી કરવા માટે દરેક પદ્ધતિ કેવી રીતે કાર્ય કરે છે તે સમજવું જરૂરી છે.
              </p>
            </section>

            {/* Section 2: Understanding Traditional Braces */}
            <section id="traditional-braces" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૨. પરંપરાગત બ્રેસીસને સમજીએ
              </h2>
              <p>
                પરંપરાગત બ્રેસીસ એ દાંતની ગોઠવણી સુધારવા માટેની સમય-સાબિત અને અત્યંત ભરોસાપાત્ર પદ્ધતિ છે. તેમાં મેડિકલ-ગ્રેડ મેટલ અથવા સિરામિક બ્રેકેટ્સ હોય છે જે દરેક દાંતની આગળની સપાટી પર ચોંટાડવામાં આવે છે અને એક પાતળા મેટલ વાયર (archwire) વડે જોડાયેલા હોય છે.
              </p>
              <p>
                સમયાંતરે મુલાકાતો દરમિયાન, તમારા ઓર્થોડોન્ટિસ્ટ આ વાયરને કાળજીપૂર્વક ગોઠવે છે જેથી દાંત પર હળવું દબાણ આવે અને તેઓ ધીમે-ધીમે તેમની યોગ્ય અને સ્વસ્થ જગ્યાએ ગોઠવાય. બ્રેસીસ જટિલ બાઇટ સમસ્યાઓ, તીવ્ર વાંકાચૂંકા દાંત અને ગંભીર ગીચતાની સારવારમાં અત્યંત અસરકારક છે.
              </p>
            </section>

            {/* Section 3: What Are Clear Aligners? */}
            <section id="clear-aligners" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૩. ક્લિયર એલાઈનર્સ શું છે?
              </h2>
              <p>
                ક્લિયર એલાઈનર્સ એક અત્યંત સૌંદર્યલક્ષી અને લગભગ અદ્રશ્ય આધુનિક ઓર્થોડોન્ટિક સોલ્યુશન છે. ફિક્સ મેટલ બ્રેકેટ્સના સ્થાને, તેમાં કસ્ટમ-મેડ, પારદર્શક થર્મોપ્લાસ્ટિક ટ્રેનો ઉપયોગ કરવામાં આવે છે જે તમારા દાંત પર આરામદાયક રીતે ફિટ થઈ જાય છે.
              </p>
              <p>
                દરેક ટ્રે ચોક્કસ દાંત પર સચોટ દબાણ લાવવા માટે ડિઝાઇન કરાયેલી હોય છે. તમારે દરેક ટ્રે સેટને અંદાજે ૧ થી ૨ અઠવાડિયા (દિવસમાં ૨૦ થી ૨૨ કલાક) માટે પહેરવો પડે છે અને ત્યારબાદ ક્રમિક રીતે બીજા સેટ પર જવાનું હોય છે, જે તમારા દાંતને પરફેક્ટ સ્માઈલ તરફ દોરી જાય છે.
              </p>
            </section>

            {/* Section 4: Key Comparison Factors */}
            <section id="comparison-factors" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૪. સરખામણી માટેના મુખ્ય પરિબળો
              </h2>
              <div className="space-y-4 my-4">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">દેખાવ અને સૌંદર્યશાસ્ત્ર</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                    <strong>ક્લિયર એલાઈનર્સ:</strong> સામાન્ય અંતરથી લગભગ અદ્રશ્ય લાગે છે, જે નોકરી કરતા લોકો, યુવાનો અને વ્યાવસાયિકો માટે લોકપ્રિય પસંદગી બનાવે છે.<br/>
                    <strong>પરંપરાગત બ્રેસીસ:</strong> દાંત પર દેખાય છે, જોકે આધુનિક સિરામિક બ્રેસીસ દાંતના રંગના બ્રેકેટ્સ ઓફર કરે છે જેથી તે ઓછા દેખાય.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">કાઢવા-પહેરી શકવાની સુવિધા અને સ્વચ્છતા</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                    <strong>ક્લિયર એલાઈનર્સ:</strong> સંપૂર્ણપણે કાઢી શકાય તેવા છે, જેનાથી તમે કોઈપણ પ્રતિબંધ વિના ખોરાક ખાઈ શકો છો અને બ્રશ તથા ફ્લોસ સરળતાથી કરી શકો છો.<br/>
                    <strong>પરંપરાગત બ્રેસીસ:</strong> દાંત પર ફિક્સ હોય છે. દર્દીઓએ વાયરની આસપાસ સફાઈ કરવાની વિશેષ પદ્ધતિઓ શીખવી પડે છે અને સખત કે ચીકણો ખોરાક ટાળવો પડે છે.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h3 className="font-sans font-bold text-[#081C3A] text-sm">આરામ અને દૈનિક ઉપયોગ</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                    <strong>ક્લિયર એલાઈનર્સ:</strong> સોફ્ટ, મેડિકલ-ગ્રેડ પ્લાસ્ટિક ટ્રે અત્યંત આરામદાયક છે અને તેનાથી હોઠ અથવા ગાલની અંદર કોઈ સ્ક્રેચ કે બળતરા થતી નથી.<br/>
                    <strong>પરંપરાગત બ્રેસીસ:</strong> બ્રેકેટ્સ અને વાયર શરૂઆતમાં થોડી સંવેદનશીલતા અથવા હળવી બળતરા પેદા કરી શકે છે, જેને ડેન્ટલ વેક્સ (મીણ) ની મદદથી આરામથી સંભાળી શકાય છે.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Which Orthodontic Option Fits You Best? */}
            <section id="decision-guide" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૫. તમારા માટે કયો વિકલ્પ શ્રેષ્ઠ છે?
              </h2>
              <p>
                તમારા માટે આદર્શ પસંદગી સંપૂર્ણપણે તમારી ક્લિનિકલ જરૂરિયાતો, દૈનિક જીવનશૈલી, શિસ્ત અને બજેટ પર આધારિત છે:
              </p>
              <ul className="space-y-2.5 pl-4 list-disc text-slate-700 text-xs sm:text-sm">
                <li>
                  જો તમને જટિલ જડબાની સમસ્યાઓ હોય, તીવ્ર વાંકાચૂંકા દાંત હોય, અથવા તમે રોજ કેટલા કલાક એલાઈનર્સ પહેર્યા તેનું ધ્યાન રાખવાની જવાબદારી વિના 'ફિક્સ' ટ્રીટમેન્ટ ઈચ્છો છો, તો <strong>પરંપરાગત બ્રેસીસ</strong> પસંદ કરો.
                </li>
                <li>
                  જો સારો દેખાવ, અદ્રશ્યતા, સફાઈની સુવિધા અને ખાવા-પીવાની સ્વતંત્રતા તમારી સર્વોચ્ચ પ્રાથમિકતા હોય અને તમે રોજ ૨૨ કલાક માટે ટ્રે પહેરવાની શિસ્ત જાળવી શકો તેમ હોવ, તો <strong>ક્લિયર એલાઈનર્સ</strong> પસંદ કરો.
                </li>
              </ul>
            </section>

            {/* Section 6: Orthodontic Care */}
            <section id="ortho-care" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૬. ઓર્થોડોન્ટિક સારવાર
              </h2>
              <p>
                પટેલ ડેન્ટલ હોસ્પિટલ, રાજકોટ ખાતે, અમે અમારા નિષ્ણાત ઓર્થોડોન્ટિસ્ટની દેખરેખ હેઠળ આ બંને અદ્યતન સારવારો પ્રદાન કરીએ છીએ. 3D ડિજિટલ ઇન્ટ્રાઓરલ સ્કેનર્સની મદદથી અમે સારવાર શરૂ થાય તે પહેલાં જ તમારી સ્માઈલ કેવી દેખાશે તેનો પ્રીવ્યૂ બતાવી શકીએ છીએ.
              </p>
            </section>

            {/* Section 7: Braces FAQ */}
            <section id="braces-faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૭. વારંવાર પૂછાતા પ્રશ્નો
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "શું ક્લિયર એલાઈનર્સ પણ પરંપરાગત બ્રેસીસ જેટલા જ અસરકારક છે?",
                    a: "હા, મોટાભાગના દર્દીઓ માટે દાંત સીધા કરવામાં ક્લિયર એલાઈનર્સ અત્યંત અસરકારક છે. જો કે, અત્યંત જટિલ બાઇટ અથવા જડબાના હાડકાના ગંભીર કેસો માટે હજી પણ પરંપરાગત બ્રેસીસને શ્રેષ્ઠ માનવામાં આવે છે."
                  },
                  {
                    q: "મારે દિવસમાં કેટલા કલાક ક્લિયર એલાઈનર્સ પહેરવા જોઈએ?",
                    a: "તમારે તમારા એલાઈનર્સ દિવસમાં ૨૦ થી ૨૨ કલાક પહેરવા જ જોઈએ. માત્ર ખાવા-પીવા, બ્રશ અને ફ્લોસ કરવા માટે જ તેને બહાર કાઢવાના હોય છે."
                  },
                  {
                    q: "રાજકોટમાં બ્રેસીસ અને ક્લિયર એલાઈનર્સનો ખર્ચ કેટલો થાય છે?",
                    a: "બ્રેસીસના પ્રકાર (મેટલ, સિરામિક, સેલ્ફ-લાઈગેટિંગ) અથવા પસંદ કરેલ એલાઈનર બ્રાન્ડના આધારે ખર્ચ બદલાય છે. અમે શરૂઆતના ચેકઅપ પછી પારદર્શક અને અનુકૂળ ચૂકવણીના વિકલ્પો આપીએ છીએ."
                  },
                  {
                    q: "શું ઓર્થોડોન્ટિક ટ્રીટમેન્ટ માત્ર બાળકો અથવા કિશોરો માટે જ છે?",
                    a: "બિલકુલ નહીં. કોઈપણ ઉંમરે દાંતને સુરક્ષિત રીતે સીધા કરી શકાય છે. હકીકતમાં, અમારી પાસે સારવાર કરાવતા ઘણા દર્દીઓ પુખ્ત વયના છે જેઓ અદ્રશ્ય એલાઈનર્સ પસંદ કરે છે."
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
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed font-sans">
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
              તમારા દાંત સીધા કરવા તૈયાર છો?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-semibold">
              આજે જ પટેલ ડેન્ટલ હોસ્પિટલ સાથે વ્યક્તિગત ઓર્થોડોન્ટિક અથવા ક્લિયર એલાઈનર્સ પરામર્શનું આયોજન કરો.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Orthodontics')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
              >
                ઓર્થોડોન્ટિક એપોઇન્ટમેન્ટ બુક કરો
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book an appointment for Orthodontics. Please share the available slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
              >
                <Phone className="h-4 w-4" /> અમને વ્હોટ્સએપ કરો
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
            <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
          </button>

          {/* Article Header */}
          <header className="space-y-4 mb-8 text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans">
              <Tag className="h-3 w-3" /> કોસ્મેટિક ડેન્ટિસ્ટ્રી
            </span>
            <h1 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#081C3A] leading-tight tracking-tight text-left">
              દાંત સફેદ કરાવ્યા પછી ચમકતા રાખવા માટેની ૫ મહત્વપૂર્ણ આદતો
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 pt-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#0D9488]" /> 25 જુલાઈ 2026
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full" />
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#0D9488]" /> 4 મિનિટનો સમય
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
          <div className="bg-[#FAFAFC] border border-slate-200/60 rounded-2xl p-5 mb-10 text-left">
            <h3 className="font-sans font-bold text-[#081C3A] text-sm uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> વિષયસૂચિ
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#0D9488]">
              <li><a href="#whitening-intro" className="hover:underline flex items-center gap-1">૧. પ્રસ્તાવના <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-1" className="hover:underline flex items-center gap-1">૨. આદત ૧: શરૂઆતના ૪૮ કલાક સફેદ આહાર (White Diet) લો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-2" className="hover:underline flex items-center gap-1">૩. આદત ૨: મૌખિક સ્વચ્છતાનું પાલન કરો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-3" className="hover:underline flex items-center gap-1">૪. આદત ૩: રંગીન પીણાં માટે સ્ટ્રોનો ઉપયોગ કરો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-4" className="hover:underline flex items-center gap-1">૫. આદત ૪: પાણી પીને હાઇડ્રેટેડ રહો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#habit-5" className="hover:underline flex items-center gap-1">૬. આદત ૫: સમયાંતરે પ્રોફેશનલ ક્લિનિંગ કરાવો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#whitening-care" className="hover:underline flex items-center gap-1">૭. પટેલ ડેન્ટલ હોસ્પિટલ ખાતે કોસ્મેટિક સારવાર <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
              <li><a href="#whitening-faq" className="hover:underline flex items-center gap-1">૮. વારંવાર પૂછાતા પ્રશ્નો <ChevronRight className="h-3 w-3 opacity-60" /></a></li>
            </ul>
          </div>

          {/* Article Sections */}
          <div className="prose prose-teal max-w-none text-slate-700 space-y-8 font-sans font-semibold text-sm sm:text-base leading-relaxed text-left">
            
            {/* Section 1: Introduction */}
            <section id="whitening-intro" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૧. પ્રસ્તાવના
              </h2>
              <p>
                પ્રોફેશનલ ટીથ વ્હાઇટનિંગ એ તમારા સ્મિતને સુંદર બનાવવા અને આત્મવિશ્વાસ વધારવાની સૌથી ઝડપી અને અસરકારક રીતોમાંની એક છે. જો કે, સફેદ અને તેજસ્વી સ્મિત મેળવવું એ માત્ર પ્રથમ પગલું છે. સાચો પડકાર તે સુંદર પરિણામોને લાંબા ગાળા સુધી જાળવી રાખવામાં છે.
              </p>
              <p>
                પટેલ ડેન્ટલ હોસ્પિટલ ખાતે વ્હાઇટનિંગ સારવાર કરાવ્યા પછી, તમારા દાંતનું ઇનેમલ (enamel) અસ્થાયી રૂપે વધુ નાજુક અને છિદ્રાળુ હોય છે, જેથી તેના પર ડાઘ પડવાની શક્યતા વધુ રહે છે. તેથી, વ્હાઇટનિંગની અસર લાંબા સમય સુધી ટકાવવા માટે યોગ્ય આદતો અપનાવવી જરૂરી છે.
              </p>
            </section>

            {/* Section 2: Habit 1 */}
            <section id="habit-1" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૨. આદત ૧: શરૂઆતના ૪૮ કલાક સફેદ આહાર (White Diet) લો
              </h2>
              <p>
                સારવાર પછી તરત જ, દાંતના ઇનેમલના છિદ્રો ખુલ્લા હોય છે, જેથી તેઓ શ્યામ રંગના ખોરાકના કણોને ઝડપથી શોષી શકે છે. તેથી અમે પ્રથમ ૪૮ કલાક માટે કડક રીતે 'વ્હાઇટ ડાયેટ' અનુસરવાની ભલામણ કરીએ છીએ:
              </p>
              <ul className="space-y-2 pl-4 list-disc text-slate-700 font-semibold font-sans text-left">
                <li><strong className="text-[#081C3A]">ટાળો:</strong> ચા, કોફી, સોડા, રેડ વાઇન, હળદરવાળી વાનગીઓ/શાકભાજી, સોયા સોસ, બીટ અને ચેરી/બેરી.</li>
                <li><strong className="text-[#081C3A]">લો:</strong> દૂધ, સાદું દહીં, સફેદ ચોખા, વ્હાઇટ સોસ પાસ્તા, પનીર, માછલી, ઈંડાની સફેદી અને બટાકા.</li>
              </ul>
            </section>

            {/* Section 3: Habit 2 */}
            <section id="habit-2" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૩. આદત ૨: મૌખિક સ્વચ્છતાનું ચુસ્તપણે પાલન કરો
              </h2>
              <p>
                દાંત પર પ્લાક (જારી) જામતી રોકવી મહત્વપૂર્ણ છે, કારણ કે પ્લાક ખોરાકના રંગોને આકર્ષે છે અને પકડી રાખે છે, જેનાથી દાંત પીળા અને નિસ્તેજ દેખાય છે.
              </p>
              <p>
                નરમ બ્રશ વડે દિવસમાં બે વાર બ્રશ કરો અને રોજ ફ્લોસ કરો. વ્હાઇટનિંગ પછીની સંભાળ માટે, અમે અઠવાડિયામાં એક કે બે વાર હળવા ડાઘ હટાવનારી નોન-એબ્રેસિવ ટૂથપેસ્ટ વાપરવાની ભલામણ કરીએ છીએ.
              </p>
            </section>

            {/* Section 4: Habit 3 */}
            <section id="habit-3" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૪. આદત ૩: રંગીન પીણાં માટે સ્ટ્રોનો ઉપયોગ કરો
              </h2>
              <p>
                ચા, કોફી કે જ્યુસ સંપૂર્ણપણે છોડી દેવું મુશ્કેલ હોય છે. આ માટે સૌથી સરળ રસ્તો એ છે કે તમે તેને પીવા માટે ઇકો-ફ્રેન્ડલી સ્ટ્રોનો ઉપયોગ કરો.
              </p>
              <p>
                સ્ટ્રોનો ઉપયોગ પીણાંને તમારા આગળના દાંતના સંપર્કમાં આવ્યા વિના સીધા મોંની પાછળ મોકલે છે. આનાથી તમારા આગળના દાંત પર ડાઘ પડવાનું જોખમ ઘણું ઘટી જાય છે.
              </p>
            </section>

            {/* Section 5: Habit 4 */}
            <section id="habit-4" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૫. આદત ૪: પાણી પીને હાઇડ્રેટેડ રહો
              </h2>
              <p>
                આખો દિવસ પૂરતું પાણી પીવું એ દાંત પરના ડાઘ અને સડો રોકવાનો સૌથી સરળ અને અસરકારક ઉપાય છે.
              </p>
              <p>
                કોઈપણ રંગીન ખોરાક કે નાસ્તો લીધા પછી તરત જ સાદા પાણીથી કોગળા કરવાથી રંગીન કણો, શર્કરા અને એસિડ તમારા દાંત પર જામતા પહેલાં ધોવાઈ જાય છે.
              </p>
            </section>

            {/* Section 6: Habit 5 */}
            <section id="habit-5" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૬. આદત ૫: સમયાંતરે પ્રોફેશનલ ક્લિનિંગ કરાવો
              </h2>
              <p>
                તમે ઘરે ગમે તેટલી કાળજી લો, છતાં પણ કેટલાક મહિનાઓ પછી દાંતની આસપાસ કડક કચરો (tartar) અને ડાઘ જમા થઈ જ જાય છે.
              </p>
              <p>
                વર્ષમાં બે વાર નિયમિત સ્કેલિંગ અને પોલિશિંગ માટે ડેન્ટિસ્ટની મુલાકાત લો. અમારા હાઇજિનિસ્ટ કોફી કે ચાના જિદ્દી ડાઘ આરામથી દૂર કરી શકે છે, જેથી તમારું સ્મિત ચમકતું રહે છે. જો તમે ફરીથી દાંત ચમકાવવા માંગતા હોવ, તો અમારી વ્હાઇટનિંગ સારવાર અત્યંત સલામત અને આરામદાયક છે.
              </p>
            </section>

            {/* Section 7: Aesthetic Solutions */}
            <section id="whitening-care" className="scroll-mt-24 space-y-3">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૭. પટેલ ડેન્ટલ હોસ્પિટલ ખાતે કોસ્મેટિક સારવાર
              </h2>
              <p>
                પટેલ ડેન્ટલ હોસ્પિટલ, રાજકોટ ખાતે, અમે અનુભવી તબીબોની સીધી દેખરેખ હેઠળ પ્રીમિયમ વ્હાઇટનિંગ ટ્રીટમેન્ટ ઓફર કરીએ છીએ જે શાનદાર પરિણામ આપે છે.
              </p>
              <p>
                અમે પેઢા અને મોંને નુકસાન ન કરે તેવી કૂલ-લાઇટ બ્લીચિંગ સિસ્ટમ અને સંવેદનશીલતા ઘટાડતી જેલનો ઉપયોગ કરીએ છીએ જેથી કોઈ પણ પ્રકારના દુખાવા વિના આરામદાયક ટ્રીટમેન્ટ પૂરી થાય.
              </p>
            </section>

            {/* Section 8: Whitening FAQ */}
            <section id="whitening-faq" className="scroll-mt-24 space-y-4">
              <h2 className="font-sans font-black text-lg sm:text-xl text-[#081C3A] border-b border-slate-100 pb-2">
                ૮. વારંવાર પૂછાતા પ્રશ્નો
              </h2>
              <div className="space-y-3">
                {[
                  {
                    q: "પ્રોફેશનલ ટીથ વ્હાઇટનિંગ કેટલો સમય ચાલે છે?",
                    a: "સરેરાશ, પ્રોફેશનલ વ્હાઇટનિંગનું પરિણામ ૧ થી ૨ વર્ષ સુધી ચાલે છે. આ સંપૂર્ણપણે તમારી ખાવાની આદતો અને મૌખિક સ્વચ્છતા પર આધારિત છે."
                  },
                  {
                    q: "શું દાંત સફેદ કરાવવાથી કાયમી સેન્સિટિવિટી થાય છે?",
                    a: "ના. સારવાર પછી તરત જ જણાતી સહેજ સેન્સિટિવિટી કામચલાઉ હોય છે જે ૨૪ થી ૪૮ કલાકમાં આપોઆપ દૂર થઈ જાય છે. અમે દર્દીના આરામ માટે ખાસ ડિસેન્સિટાઇઝિંગ જેલનો ઉપયોગ કરીએ છીએ."
                  },
                  {
                    q: "શું ચારકોલ (કોલસાવાળી) ટૂથપેસ્ટ દાંત સફેદ રાખવામાં મદદ કરી શકે?",
                    a: "અમે ચારકોલ ટૂથપેસ્ટ વાપરવાની સલાહ આપતા નથી. ચારકોલ ઘણો ખરબચડો હોવાથી તે દાંતના રક્ષણાત્મક પડ (enamel) ને નુકસાન પહોંચાડે છે અને દાંતની સંવેદનશીલતા વધારે છે."
                  },
                  {
                    q: "પ્રોફેશનલ ટીથ વ્હાઇટનિંગ કેટલી વાર કરાવી શકાય?",
                    a: "દાંતના કુદરતી બંધારણની સુરક્ષા માટે અમે વર્ષમાં માત્ર એક જ વાર વ્હાઇટનિંગ કરાવવાની ભલામણ કરીએ છીએ."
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
                            <div className="px-5 py-4 text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed font-sans">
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
              તમારું સ્મિત તેજસ્વી બનાવવા તૈયાર છો?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-semibold">
              આજે જ પટેલ ડેન્ટલ હોસ્પિટલ સાથે પ્રોફેશનલ ટીથ વ્હાઇટનિંગ પરામર્શનું આયોજન કરો.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => openAppointmentModal('Teeth Whitening')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
              >
                વ્હાઇટનિંગ એપોઇન્ટમેન્ટ બુક કરો
              </button>
              <a
                href={getWhatsAppUrl("Hello Patel Dental Hospital, I would like to book a Teeth Whitening appointment. Please share the available appointment slots.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
              >
                <Phone className="h-4 w-4" /> અમને વ્હોટ્સએપ કરો
              </a>
            </div>
          </footer>
        </article>
      );
    }

    // Default Fallback details for other mock posts
    const activePost = BLOG_POSTS.find(p => p.id === selectedPostId);
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-left">
        <button 
          onClick={handleBackToList}
          className="inline-flex items-center gap-2 text-xs font-black text-[#0D9488] uppercase tracking-wider hover:text-[#081C3A] transition mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> બ્લોગ લિસ્ટ પર પાછા જાઓ
        </button>

        <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-black text-[#0D9488] uppercase tracking-widest px-3 py-1 bg-teal-50/80 rounded-full border border-teal-100/60 font-sans mb-4">
          {activePost?.category}
        </span>
        <h1 className="font-sans font-black text-2xl sm:text-3xl text-[#081C3A] leading-tight mb-4 text-left">{activePost?.title}</h1>
        <div className="flex gap-4 text-xs font-semibold text-slate-400 mb-8">
          <span>{activePost?.date}</span>
          <span>·</span>
          <span>{activePost?.readingTime}</span>
        </div>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8 border">
          <img src={activePost?.image} alt={activePost?.imageAlt} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>

        <div className="prose max-w-none text-slate-700 space-y-6 font-sans font-semibold text-sm sm:text-base leading-relaxed text-left">
          <p>{activePost?.excerpt}</p>
          <p>
            અમારા તબીબી નિષ્ણાતો હાલમાં આ માર્ગદર્શિકા માટે સંપૂર્ણ માહિતી અને તબીબી ચિત્રોનું સંકલન કરી રહ્યા છે. કૃપા કરીને ટૂંક સમયમાં ફરી મુલાકાત લો અથવા કોઈપણ પ્રશ્નો માટે અમારા ડોક્ટરોનો સીધો સંપર્ક કરો.
          </p>
        </div>

        <div className="mt-10 p-6 bg-slate-50 border border-slate-100 rounded-2xl text-center space-y-4">
          <h3 className="font-sans font-bold text-[#081C3A] text-base">શું તમે વધુ જાણવા માંગો છો?</h3>
          <button
            onClick={() => openAppointmentModal(activePost?.category)}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer font-sans"
          >
            અમારા ડોક્ટરોનો સંપર્ક કરો
          </button>
        </div>
      </div>
    );
  };

  return (
    <div id="blog-page-root" className="bg-[#FAFAFC] min-h-screen">
      
      {/* Page Title Header Banner */}
      <section className="pt-[108px] sm:pt-[124px] lg:pt-[140px] pb-10 bg-white border-b border-slate-100 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[#0D9488] font-extrabold text-xs tracking-widest uppercase flex items-center justify-center gap-1.5 mb-1 font-sans">
              <BookOpen className="h-4 w-4 text-[#0D9488]" /> ડેન્ટલ લાઇબ્રેરી અને પેશન્ટ ગાઇડ્સ
            </span>
            {selectedPostId ? (
              <h2 className="text-[#081C3A] text-2xl sm:text-3xl lg:text-4xl font-sans font-black tracking-tight leading-tight text-center">
                લેખ વાંચો
              </h2>
            ) : (
              <h1 className="text-[#081C3A] text-2xl sm:text-3xl lg:text-4xl font-sans font-black tracking-tight leading-tight text-center">
                પટેલ ડેન્ટલ બ્લોગ
              </h1>
            )}
            <p className="text-slate-700 text-xs sm:text-sm md:text-base font-sans font-semibold leading-relaxed max-w-2xl mx-auto text-center">
              {selectedPostId 
                ? "વૈજ્ઞાનિક પાયા, ક્લિનિકલ પ્રક્રિયાઓ અને ઘરેલું સંભાળની પદ્ધતિઓ સમજો." 
                : "રાજકોટની પટેલ ડેન્ટલ હોસ્પિટલની અનુભવી ડેન્ટલ ટીમ દ્વારા પ્રકાશિત વ્યાવસાયિક માર્ગદર્શિકા, સારવારની વિગતો અને ઓર્થોડોન્ટિક સલાહ."}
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
                      placeholder="ડેન્ટલ ગાઇડ્સ શોધો..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] font-sans font-semibold"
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
                        className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs hover:shadow-xs transition-all duration-300 flex flex-col group text-left"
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
                              className="font-sans font-bold text-[#081C3A] text-base leading-snug group-hover:text-[#0D9488] transition-colors cursor-pointer text-left"
                            >
                              {post.title}
                            </h3>
                            <p className="text-slate-500 text-xs sm:text-sm font-sans font-medium leading-relaxed line-clamp-3 text-left">
                              {post.excerpt}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-slate-100">
                            <button
                              onClick={() => handlePostClick(post.id)}
                              className="inline-flex items-center gap-1 text-xs font-black text-[#0D9488] uppercase tracking-wider group-hover:gap-1.5 transition-all cursor-pointer"
                            >
                              વધુ વાંચો <span className="font-sans font-black">→</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-white border rounded-2xl max-w-md mx-auto p-8 space-y-3">
                    <Search className="h-10 w-10 text-slate-300 mx-auto" />
                    <h3 className="font-sans font-bold text-[#081C3A] text-base">કોઈ ડેન્ટલ માર્ગદર્શિકા મળી નથી</h3>
                    <p className="text-slate-400 text-xs font-medium">
                      કૃપા કરીને તમારા કીવર્ડ બદલો અથવા અન્ય કેટેગરી પસંદ કરો.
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
