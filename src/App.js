import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Fix from './pages/Fix';
import Learn from './pages/Learn';
import Faq, { faqs } from './pages/Faq';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import Scan from './pages/Scan';
import About from './pages/About';
import Guides from './pages/Guides';
import Guide from './pages/Guide';
import { GUIDES } from './guides';

const BASE_URL = 'https://www.oledburncare.com';

export const pageMeta = {
  '/': {
    title: 'OLED Burn-in: Check, Prevent & Understand | OLED Burn Care',
    description: 'Free browser tools to check an OLED screen for burn-in and fade temporary image retention, plus practical guides to preventing burn-in on phones, TVs and monitors.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'OLED Burn Care — Free Burn-in Scanner, Pixel Refresh & Guides',
      'description': 'Free browser tools to check an OLED screen for burn-in and fade temporary image retention, plus practical guides.',
      'url': BASE_URL,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [{ '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL }]
      }
    }],
  },
  '/fix': {
    title: 'Free OLED Pixel Refresh Tool for Image Retention | OLED Burn Care',
    description: 'Free full-screen pixel refresh in your browser. Helps temporary OLED image retention fade; explains honestly why it cannot reverse true burn-in. Timer and break reminders, no download.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'Free OLED Pixel Refresh Tool',
      'description': 'Free full-screen pixel refresh that helps temporary OLED image retention fade.',
      'url': `${BASE_URL}/fix`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': 'Pixel Refresh', 'item': `${BASE_URL}/fix` }
        ]
      }
    }],
  },
  '/scan': {
    title: 'Free OLED Burn-in Scanner | Detect Screen Damage Online',
    description: 'Free online burn-in scanner. Display solid colors on your screen to detect ghost images, uneven patches, and burn-in damage on any OLED or AMOLED display. No download required.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'Free OLED Burn-in Scanner',
      'description': 'Free online burn-in scanner to detect OLED screen damage by displaying solid test colors.',
      'url': `${BASE_URL}/scan`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': 'Scan Tool', 'item': `${BASE_URL}/scan` }
        ]
      }
    }],
  },
  '/learn': {
    title: 'What Is OLED Burn-in? Causes, Prevention & Repair Options',
    description: 'What causes OLED burn-in, how it differs from image retention, how to prevent it, and what your options are when it will not go away. For OLED and AMOLED phones, TVs and monitors.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'What Is OLED Burn-in? Causes, Prevention & Repair Options',
      'description': 'Learn what causes OLED burn-in, how it differs from image retention, and how to prevent it.',
      'url': `${BASE_URL}/learn`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': 'Learn', 'item': `${BASE_URL}/learn` }
        ]
      }
    }, {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      'name': 'How to Prevent OLED Burn-in',
      'description': 'Step-by-step guide to preventing OLED burn-in on your phone, TV, or monitor.',
      'totalTime': 'PT5M',
      'step': [
        { '@type': 'HowToStep', 'name': 'Reduce brightness', 'text': 'Keep your screen brightness below 50-60% to reduce pixel wear.' },
        { '@type': 'HowToStep', 'name': 'Use dark mode', 'text': 'OLED pixels are off when displaying black. Dark themes reduce pixel usage.' },
        { '@type': 'HowToStep', 'name': 'Shorten screen timeout', 'text': 'Set screen timeout to 30 seconds or less to give pixels rest.' },
        { '@type': 'HowToStep', 'name': 'Enable auto-brightness', 'text': 'Auto-brightness prevents unnecessary high brightness in dark environments.' },
        { '@type': 'HowToStep', 'name': 'Rotate wallpapers', 'text': 'Avoid static wallpapers with bright, fixed elements that concentrate pixel wear.' },
        { '@type': 'HowToStep', 'name': 'Use gesture navigation', 'text': 'Replace on-screen navigation buttons with gestures to prevent nav bar burn-in.' }
      ]
    }],
  },
  '/faq': {
    title: 'OLED Burn-in FAQ: Common Questions & Answers',
    description: 'Frequently asked questions about OLED burn-in: whether it is permanent, what pixel refresh can and cannot do, prevention, warranty coverage, and more.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqs.map((f) => ({
        '@type': 'Question',
        'name': f.question,
        'acceptedAnswer': { '@type': 'Answer', 'text': f.answer },
      })),
    }, {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
        { '@type': 'ListItem', 'position': 2, 'name': 'FAQ', 'item': `${BASE_URL}/faq` }
      ]
    }],
  },
  '/contact': {
    title: 'Contact Us — OLED Burn Care',
    description: 'Get in touch with the OLED Burn Care team. Report issues, ask questions, or send feedback about our burn-in fix tools and guides.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      'name': 'Contact OLED Burn Care',
      'url': `${BASE_URL}/contact`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': 'Contact', 'item': `${BASE_URL}/contact` }
        ]
      }
    }],
  },
  '/privacy-policy': {
    title: 'Privacy Policy — OLED Burn Care',
    description: 'Read the privacy policy for OLED Burn Care. Learn how we handle your data, advertising partners, and your privacy rights.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': 'Privacy Policy — OLED Burn Care',
      'url': `${BASE_URL}/privacy-policy`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
    }],
  },
  '/about': {
    title: 'About OLED Burn Care',
    description: 'Who runs OLED Burn Care, why it exists, how the free burn-in scanner and pixel refresh tools work, what they cannot do, and how to get in touch.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      'name': 'About OLED Burn Care',
      'url': `${BASE_URL}/about`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': 'About', 'item': `${BASE_URL}/about` }
        ]
      }
    }],
  },
  '/guides': {
    title: 'OLED Burn-in Guides | OLED Burn Care',
    description: 'Practical guides to OLED burn-in: telling it from image retention, what actually reduces it, and the settings that slow it down on Samsung, Pixel and iPhone, OLED TVs and monitors.',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'OLED Burn-in Guides',
      'url': `${BASE_URL}/guides`,
      'isPartOf': { '@type': 'WebSite', 'name': 'OLED Burn Care', 'url': BASE_URL },
      'hasPart': GUIDES.map((g) => ({ '@type': 'Article', 'headline': g.title, 'url': `${BASE_URL}/guides/${g.slug}` })),
      'breadcrumb': {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': `${BASE_URL}/guides` }
        ]
      }
    }],
  },
  ...Object.fromEntries(
    GUIDES.map((g) => [
      `/guides/${g.slug}`,
      {
        title: g.metaTitle,
        description: g.description,
        jsonLd: [{
          '@context': 'https://schema.org',
          '@type': 'Article',
          'headline': g.title,
          'description': g.description,
          'url': `${BASE_URL}/guides/${g.slug}`,
          'mainEntityOfPage': `${BASE_URL}/guides/${g.slug}`,
          'datePublished': g.published,
          'dateModified': g.updated,
          'author': { '@type': 'Organization', 'name': 'OLED Burn Care', 'url': `${BASE_URL}/about` },
          'publisher': {
            '@type': 'Organization',
            'name': 'OLED Burn Care',
            'logo': { '@type': 'ImageObject', 'url': `${BASE_URL}/app_icon.png` }
          },
        }, {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': BASE_URL },
            { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': `${BASE_URL}/guides` },
            { '@type': 'ListItem', 'position': 3, 'name': g.shortTitle, 'item': `${BASE_URL}/guides/${g.slug}` }
          ]
        }],
      },
    ])
  ),
};

// New page: start at the top, or at the section named in the link (e.g. /learn#prevention).
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const DocumentMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const meta = pageMeta[path] || pageMeta['/'];
    document.title = meta.title;

    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      desc = document.createElement('meta');
      desc.name = 'description';
      document.head.appendChild(desc);
    }
    desc.content = meta.description;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${BASE_URL}${path === '/' ? '/' : path}`;

    let prevLdScripts = document.querySelectorAll('script[data-dynamic-ld]');
    prevLdScripts.forEach(s => s.remove());

    if (meta.jsonLd) {
      meta.jsonLd.forEach((ld) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-dynamic-ld', 'true');
        script.textContent = JSON.stringify(ld);
        document.head.appendChild(script);
      });
    }
  }, [pathname]);

  return null;
};

// The router is supplied by the caller: BrowserRouter in src/index.js,
// StaticRouter in src/prerender-entry.js (build-time prerendering).
const App = () => (
  <>
    <ScrollToTop />
    <DocumentMeta />
    <div className="flex min-h-screen flex-col bg-ink">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fix" element={<Fix />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/guides/:slug" element={<Guide />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  </>
);

export default App;