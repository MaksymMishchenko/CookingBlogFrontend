import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoConfig {
    title?: string | null;
    description?: string | null;
    appendSiteName?: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class SeoService {
    private readonly titleService = inject(Title);
    private readonly metaService = inject(Meta);

    private readonly siteName = 'CookingBlog';
    private readonly defaultTitle = 'CookingBlog — Delicious Recipes & Culinary Tips';
    private readonly defaultDescription =
        'Explore easy recipes, cooking tips, and culinary inspiration on CookingBlog.';
    private readonly fallbackDescription =
        'Read this recipe and cooking guide on CookingBlog.';

    updatePageSeo(config: SeoConfig): void {
        const rawTitle = config.title?.trim();
        const shouldAppendSiteName = config.appendSiteName ?? true;

        const finalTitle = rawTitle
            ? shouldAppendSiteName
                ? this.formatPageTitle(rawTitle)
                : rawTitle
            : this.defaultTitle;

        const finalDescription = config.description?.trim() || this.fallbackDescription;

        this.titleService.setTitle(finalTitle);
        this.metaService.updateTag({
            name: 'description',
            content: finalDescription
        });
    }

    resetToDefault(): void {
        this.titleService.setTitle(this.defaultTitle);
        this.metaService.updateTag({
            name: 'description',
            content: this.defaultDescription
        });
    }

    private formatPageTitle(rawTitle: string): string {
        const clean = rawTitle.trim();
        if (!clean) {
            return this.siteName;
        }

        const dashSuffix = ` - ${this.siteName}`;
        const pipeSuffix = ` | ${this.siteName}`;
        const lower = clean.toLowerCase();

        if (lower.endsWith(dashSuffix.toLowerCase()) || lower.endsWith(pipeSuffix.toLowerCase())) {
            return clean;
        }

        return `${clean}${dashSuffix}`;
    }
}