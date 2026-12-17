import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../../contexts/LanguageContext.jsx';

const SITE_URL = 'https://fotabohashi.vercel.app';
const SITE_NAME = 'Fotabo Hashi';
const SHARE_IMAGE = `${SITE_URL}/images/fotabo-hashi-social.png`;

const PRIVATE_PAGE_TITLES = [
  { match: /^\/(?:login)\/?$/, en: 'Log in', bn: 'লগ ইন' },
  { match: /^\/register\/?$/, en: 'Create account', bn: 'অ্যাকাউন্ট তৈরি করুন' },
  { match: /^\/(?:forgot-password|reset-password)\/?$/, en: 'Password help', bn: 'পাসওয়ার্ড সহায়তা' },
  { match: /^\/dashboard\/?$/, en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
  { match: /^\/donors\/?$/, en: 'Find donors', bn: 'রক্তদাতা খুঁজুন' },
  { match: /^\/requests(?:\/.*)?$/, en: 'Blood requests', bn: 'রক্তের অনুরোধ' },
  { match: /^\/leaderboard\/?$/, en: 'Leaderboard', bn: 'দাতা তালিকা' },
  { match: /^\/profile\/?$/, en: 'Profile', bn: 'প্রোফাইল' },
  { match: /^\/settings\/?$/, en: 'Settings', bn: 'সেটিংস' },
  { match: /^\/admin(?:\/.*)?$/, en: 'Administration', bn: 'প্রশাসন' },
];

const HOME_COPY = {
  en: {
    title: `${SITE_NAME} | Find Blood Donors in Bangladesh`,
    description: 'Find volunteer blood donors in Bangladesh with Fotabo Hashi. Share urgent blood requests and support voluntary donation in Ashuganj, Brahmanbaria.',
  },
  bn: {
    title: 'ফটাব হাসি | বাংলাদেশে রক্তদাতা খুঁজুন',
    description: 'ফটাব হাসির মাধ্যমে বাংলাদেশে স্বেচ্ছায় রক্তদাতা খুঁজুন। জরুরি রক্তের অনুরোধ জানান এবং আশুগঞ্জ, ব্রাহ্মণবাড়িয়ায় স্বেচ্ছায় রক্তদানে সহায়তা করুন।',
  },
};

function setMeta(attribute, key, value) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!url) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = url;
}

export default function SeoManager() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    const isHome = pathname === '/';
    const language = lang === 'bn' ? 'bn' : 'en';
    const privatePage = PRIVATE_PAGE_TITLES.find((page) => page.match.test(pathname));
    const title = isHome
      ? HOME_COPY[language].title
      : `${privatePage?.[language] || SITE_NAME} | ${SITE_NAME}`;
    const description = isHome
      ? HOME_COPY[language].description
      : language === 'bn'
        ? 'ফটাব হাসির সদস্যদের জন্য অ্যাকাউন্ট ও সেবা পৃষ্ঠা।'
        : 'Account and member services for Fotabo Hashi.';

    document.title = title;
    document.documentElement.lang = language;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', isHome ? 'index, follow, max-image-preview:large' : 'noindex, nofollow');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:locale', language === 'bn' ? 'bn_BD' : 'en_BD');
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    if (isHome) {
      setCanonical(`${SITE_URL}/`);
      setMeta('property', 'og:url', `${SITE_URL}/`);
      setMeta('property', 'og:image', SHARE_IMAGE);
      setMeta('property', 'og:image:secure_url', SHARE_IMAGE);
      setMeta('property', 'og:image:type', 'image/png');
      setMeta('property', 'og:image:width', '1200');
      setMeta('property', 'og:image:height', '630');
      setMeta('property', 'og:image:alt', 'Fotabo Hashi helps connect volunteer blood donors in Bangladesh');
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('name', 'twitter:image', SHARE_IMAGE);
      setMeta('name', 'twitter:image:alt', 'Fotabo Hashi helps connect volunteer blood donors in Bangladesh');
    } else {
      setCanonical('');
      document.head.querySelector('meta[property="og:url"]')?.remove();
      document.head.querySelector('meta[property="og:image"]')?.remove();
      document.head.querySelector('meta[property="og:image:secure_url"]')?.remove();
      document.head.querySelector('meta[property="og:image:type"]')?.remove();
      document.head.querySelector('meta[property="og:image:width"]')?.remove();
      document.head.querySelector('meta[property="og:image:height"]')?.remove();
      document.head.querySelector('meta[property="og:image:alt"]')?.remove();
      document.head.querySelector('meta[name="twitter:image"]')?.remove();
      document.head.querySelector('meta[name="twitter:image:alt"]')?.remove();
    }
  }, [lang, pathname]);

  return null;
}
