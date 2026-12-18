import siteContent from "@/data/site-content.json";

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const SITE_CONTENT = siteContent;
export const SITE_BRAND = siteContent.brand;
export const PAGE_HERO_CONFIG = siteContent.pageHero;
export const NAV_ITEMS: NavItem[] = siteContent.navItems;
export const FOOTER_CONTENT = siteContent.footer;
export const HOME_CONTENT = siteContent.home;
export const ABOUT_CONTENT = siteContent.aboutPage;
export const SOLUTIONS_PAGE_CONTENT = siteContent.solutionsPage;
export const SOLUTIONS_DATA = siteContent.solutions;
export const SERVICES_PAGE_CONTENT = siteContent.servicesPage;
export const SERVICES_DATA = siteContent.services;
export const PRODUCTS_DATA = siteContent.products;
export const INSIGHTS_DATA = siteContent.insights;
export const TESTIMONIALS_DATA = siteContent.testimonials;
export const FAQS_DATA = siteContent.faqs;
export const CASE_STUDIES_DATA = siteContent.caseStudies;
export const SUSTAINABILITY_CONTENT = siteContent.sustainability;
export const RESOURCES_CONTENT = siteContent.resourcesPage;
export const CAREERS_CONTENT = siteContent.careersPage;
export const CONTACT_CONTENT = siteContent.contactPage;
export const GET_IN_TOUCH_CONTENT = siteContent.getInTouchPage;
export const BLOG_PAGE_CONTENT = siteContent.blogPage;
export const TEAM_PAGE_CONTENT = siteContent.teamPage;
export const GALLERY_PAGE_CONTENT = siteContent.galleryPage;
export const WHY_CHOOSE_US_PAGE_CONTENT = siteContent.whyChooseUsPage;
export const MISSION_VISION_PAGE_CONTENT = siteContent.missionVisionPage;
