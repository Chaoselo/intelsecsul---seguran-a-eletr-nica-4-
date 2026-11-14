import { siteConfig } from '../config/siteConfig';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface ServiceSchemaOptions {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  areaServed?: Array<Record<string, string>>;
}

function normalizeAbsoluteUrl(url: string): string {
  let clean = url.startsWith('http')
    ? url
    : `${siteConfig.domain}${url.startsWith('/') ? url : `/${url}`}`;
  if (!clean.endsWith('/')) {
    clean = `${clean}/`;
  }
  return clean;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => {
      let fullUrl = item.url;
      if (!fullUrl.startsWith('http')) {
        const cleanPath = item.url.startsWith('/') ? item.url : `/${item.url}`;
        fullUrl = `https://intelsecsul.com.br${cleanPath}`;
      }
      return {
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": fullUrl
      };
    })
  };
}

export function buildServiceSchema({
  name,
  description,
  url,
  serviceType,
  areaServed,
}: ServiceSchemaOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": name,
    "serviceType": serviceType || name,
    "description": description,
    "url": normalizeAbsoluteUrl(url),
    "provider": {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://intelsecsul.com.br/#organization",
      "name": siteConfig.name,
      "telephone": siteConfig.phoneSchema,
      "email": siteConfig.email
    },
    "areaServed": areaServed || siteConfig.citiesServed.map((c) => ({ "@type": "City", "name": c }))
  };
}
