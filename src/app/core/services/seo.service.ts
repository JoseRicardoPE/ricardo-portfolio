import { inject, Injectable, DOCUMENT } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly defaultTitle = 'Ricardo Pacheco | Frontend Engineer';
  private readonly defaultDescription =
    'Frontend Engineer specialized in Angular, TypeScript and modern, scalable web applications.';

  private readonly document = inject(DOCUMENT);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly translateService = inject(TranslateService);

  updateMetadata(titleKey: string, descriptionKey: string): void {
    const translatedTitle = this.translateService.instant(titleKey);
    const translatedDescription = this.translateService.instant(descriptionKey);

    const title =
      typeof translatedTitle === 'string' && translatedTitle.trim() && translatedTitle !== titleKey
        ? translatedTitle
        : this.defaultTitle;
    
    const description =
      typeof translatedDescription === 'string' &&
      translatedDescription.trim() &&
      translatedDescription !== descriptionKey
        ? translatedDescription
        : this.defaultDescription;

    this.updateCustomMetadata(title, description);
    this.updateRobots(true);
  }

  updateCustomMetadata(title: string, description: string): void {
    const safeTitle = title.trim() || this.defaultTitle;
    const safeDescription = description.trim() || this.defaultDescription;

    this.titleService.setTitle(safeTitle);

    this.metaService.updateTag({
      name: 'description',
      content: safeDescription,
    });

    // Open Graph meta tags
    this.metaService.updateTag({
      property: 'og:title',
      content: safeTitle,
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: safeDescription,
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.metaService.updateTag({
      property: 'og:site_name',
      content: 'Ricardo Pacheco | Frontend Engineer',
    });

    this.metaService.updateTag({
      property: 'og:image',
      content: 'https://portfolioricardo.com/images/og-portfolio.jpg',
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: new URL(this.document.location.pathname, 'https://portfolioricardo.com').href,
    });

    this.updateCanonicalUrl();
  }

  updateRobots(indexable: boolean): void {
    this.metaService.updateTag({
      name: 'robots',
      content: indexable ? 'index, follow' : 'noindex, follow',
    });
  }

  updateCanonicalUrl(): void {
    const baseUrl = 'https://portfolioricardo.com';
    const pathname = this.document.location.pathname;

    const normalizePath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

    const canonicalUrl = new URL(normalizePath, baseUrl).href;

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }

  removeCanonicalUrl(): void {
    this.document.querySelector('link[rel="canonical"]')?.remove();
  }
}
