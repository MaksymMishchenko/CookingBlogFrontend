import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { SeoService } from './seo.service';

describe('SeoService', () => {
    let service: SeoService;
    let titleSpy: jasmine.SpyObj<Title>;
    let metaSpy: jasmine.SpyObj<Meta>;

    beforeEach(() => {
        titleSpy = jasmine.createSpyObj('Title', ['setTitle']);
        metaSpy = jasmine.createSpyObj('Meta', ['updateTag']);

        TestBed.configureTestingModule({
            providers: [
                SeoService,
                { provide: Title, useValue: titleSpy },
                { provide: Meta, useValue: metaSpy }
            ]
        });

        service = TestBed.inject(SeoService);
    });

    it('should append site name to title and set description', () => {
        service.updatePageSeo({
            title: 'Homemade Borscht',
            description: 'Traditional Ukrainian recipe.'
        });

        expect(titleSpy.setTitle).toHaveBeenCalledWith('Homemade Borscht - CookingBlog');
        expect(metaSpy.updateTag).toHaveBeenCalledWith({
            name: 'description',
            content: 'Traditional Ukrainian recipe.'
        });
    });

    it('should not duplicate site name if title already ends with " - CookingBlog" or " | CookingBlog"', () => {
        service.updatePageSeo({ title: 'Homemade Borscht - CookingBlog' });
        expect(titleSpy.setTitle).toHaveBeenCalledWith('Homemade Borscht - CookingBlog');

        service.updatePageSeo({ title: 'Homemade Borscht | CookingBlog' });
        expect(titleSpy.setTitle).toHaveBeenCalledWith('Homemade Borscht | CookingBlog');
    });

    it('should use fallback description when description is empty or null', () => {
        service.updatePageSeo({ title: 'Apple Pie', description: '   ' });

        expect(metaSpy.updateTag).toHaveBeenCalledWith({
            name: 'description',
            content: 'Read this recipe and cooking guide on CookingBlog.'
        });
    });

    it('should reset title and description to defaults', () => {
        service.resetToDefault();

        expect(titleSpy.setTitle).toHaveBeenCalledWith(
            'CookingBlog — Delicious Recipes & Culinary Tips'
        );
        expect(metaSpy.updateTag).toHaveBeenCalledWith({
            name: 'description',
            content: 'Explore easy recipes, cooking tips, and culinary inspiration on CookingBlog.'
        });
    });
});