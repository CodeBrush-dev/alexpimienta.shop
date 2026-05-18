// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.alexpimienta.shop",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.alexpimienta.shop/","title_tag":"Art and Design Mixed Media Art | Alex Pimienta","meta_description":"Explore wearable art, mixed media, sculpture and handcrafted jewelry by artist Alex Pimienta. Discover unique art and custom pieces for body and home."},{"page_url":"https://www.alexpimienta.shop/home","title_tag":"Sculptural Design Unique Wearable Art | Alex Pimienta","meta_description":"Discover sculptural wearable art, handcrafted jewelry and mixed media pieces by Alex Pimienta. Explore one-of-a-kind art objects that transform fashion and space."},{"page_url":"https://www.alexpimienta.shop/painting","title_tag":"Acrylic Paintings Figurative Paintings | Alex Pimienta","meta_description":"Browse original acrylic figurative paintings by Alex Pimienta. Contemporary art inspired by nature, myth and women, created as powerful, large-scale artworks."},{"page_url":"https://www.alexpimienta.shop/jewelry","title_tag":"Handcrafted Jewelry Unique Wearable Art | Alex Pimienta","meta_description":"Shop handcrafted silver jewelry and unique wearable art by Alex Pimienta. Discover sculptural rings, bracelets and necklaces designed as small works of art."},{"page_url":"https://www.alexpimienta.shop/shop-3","title_tag":"Mixed Media Art Handcrafted Jewelry | Alex Pimienta","meta_description":"Shop mixed media art, drawings and handcrafted jewelry by Alex Pimienta. Find unique wearable art, custom pieces and small-format artworks for collectors."},{"page_url":"https://www.alexpimienta.shop/contact-3","title_tag":"Custom Art Pieces Contact | Alex Pimienta","meta_description":"Contact artist Alex Pimienta for inquiries about custom art pieces, wearable art and handcrafted jewelry. Get details on commissions, shipping and orders."},{"page_url":"https://www.alexpimienta.shop/instagram","title_tag":"Art and Design Instagram | Alex Pimienta","meta_description":"Follow artist Alex Pimienta on Instagram for new wearable art, mixed media works, handcrafted jewelry and behind-the-scenes studio updates."},{"page_url":"https://www.alexpimienta.shop/mixed-media","title_tag":"Mixed Media Art Contemporary Sculpture | Alex Pimienta","meta_description":"Explore mixed media art on paper and canvas by Alex Pimienta. Discover expressive drawings and contemporary works that blend texture, line and narrative."},{"page_url":"https://www.alexpimienta.shop/blog","title_tag":"Art and Design Unique Wearable Art | Blog","meta_description":"Read the Alex Pimienta blog for stories on wearable art, handcrafted jewelry, gift ideas and art collecting. Learn how to shop and style unique art pieces."}],"keywords":["art and design","mixed media art","handcrafted jewelry","sculptural design","unique wearable art","acrylic paintings","contemporary sculpture","custom art pieces","artistic home decor","figurative paintings"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": "https://www.alexpimienta.shop/#store",
  "name": "Alex Pimienta Art&Design",
  "url": "https://www.alexpimienta.shop/",
  "description": "Online studio and shop by artist Alex Pimienta offering wearable art, handmade jewelry, paintings, sculptures, and mixed-media artworks.",
  "image": [
    "https://wixmp-fe53c9ff592a4da924211f23.wixmp.com/users/0861ab54-175b-4df3-8cad-73b37320bb51/design-previews/d84c16c4-cb94-48f5-b1db-64149f50c4c2/1764605858271-transparentThumbnail.png",
    "https://static.wixstatic.com/media/0861ab_793e4f9a76d249db9bcba64475e45e65~mv2.jpg/v1/fill/w_454,h_565,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/pen%20and%20ink%20face_edited_edited.jpg",
    "https://static.wixstatic.com/media/0861ab_2c3dfefc66fa4606b626da50a4ff875b~mv2.jpg/v1/fill/w_338,h_540,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC01611_edited_edited_edited.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/0861ab_2c3dfefc66fa4606b626da50a4ff875b%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/0861ab_2c3dfefc66fa4606b626da50a4ff875b%7Emv2.jpg",
  "founder": {
    "@type": "Person",
    "name": "Alex Pimienta"
  },
  "foundingDate": "2024",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "89 Verona St Apt 1L",
    "addressLocality": "Brooklyn",
    "addressRegion": "NY",
    "postalCode": "11231",
    "addressCountry": "US"
  },
  "telephone": "+1-718-753-4927",
  "email": "mailto:artpimienta@gmail.com",
  "sameAs": [
    "https://www.instagram.com/pimienta_alex"
  ],
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "United States"
    },
    {
      "@type": "Country",
      "name": "International"
    }
  ],
  "shippingDetails": [
    {
      "@type": "OfferShippingDetails",
      "shippingDestination": {
        "@type": "DefinedRegion",
        "addressCountry": "US"
      },
      "shippingRate": {
        "@type": "MonetaryAmount",
        "value": "0",
        "currency": "USD"
      },
      "shippingLabel": "Domestic shipping for jewelry and small drawings (9\"x12\")",
      "deliveryTime": {
        "@type": "ShippingDeliveryTime"
      }
    },
    {
      "@type": "OfferShippingDetails",
      "shippingDestination": {
        "@type": "DefinedRegion",
        "addressCountry": "US"
      },
      "shippingLabel": "Domestic shipping for sculptures, objects, and large drawings calculated separately"
    },
    {
      "@type": "OfferShippingDetails",
      "shippingDestination": {
        "@type": "DefinedRegion",
        "addressCountry": "International"
      },
      "shippingLabel": "International shipping rates vary by country"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Art & Wearable Objects Catalog",
    "url": "https://www.alexpimienta.shop/shop-3",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Jewelry",
        "url": "https://www.alexpimienta.shop/jewelry"
      },
      {
        "@type": "OfferCatalog",
        "name": "Painting",
        "url": "https://www.alexpimienta.shop/painting"
      },
      {
        "@type": "OfferCatalog",
        "name": "Mixed Media",
        "url": "https://www.alexpimienta.shop/mixed-media"
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "url": "https://www.alexpimienta.shop/jewelry",
      "category": "Jewelry",
      "itemOffered": {
        "@type": "Product",
        "name": "Handmade silver and mixed-material jewelry",
        "description": "Unique wearable art including handmade silver rings, bracelets, necklaces, and mixed-material jewelry pieces."
      }
    },
    {
      "@type": "Offer",
      "url": "https://www.alexpimienta.shop/painting",
      "category": "Painting",
      "itemOffered": {
        "@type": "Product",
        "name": "Original paintings",
        "description": "Figurative and abstract acrylic paintings exploring the relationship between women and nature."
      }
    },
    {
      "@type": "Offer",
      "url": "https://www.alexpimienta.shop/mixed-media",
      "category": "Mixed Media",
      "itemOffered": {
        "@type": "Product",
        "name": "Mixed-media artworks",
        "description": "Mixed-media works on paper and canvas, including drawings and sculptural-inspired pieces."
      }
    }
  ],
  "hasFAQPage": {
    "@type": "FAQPage",
    "url": "https://www.alexpimienta.shop/",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is your return policy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We accept returns within 14 days of delivery for unworn and undamaged items. Custom pieces are non-refundable. Please contact us for return instructions."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
