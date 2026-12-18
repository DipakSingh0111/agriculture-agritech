import rawJsonData from "@/data/site-content.json";

export interface LinkItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: LinkItem[];
}

export interface BrandConfig {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  copyright: string;
  navbarLogo: string;
  footerLogo: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface GlobalData extends BrandConfig {
  pageHeroBannerImage: string;
}

export interface HeaderData {
  brand: BrandConfig;
  navItems: NavItem[];
}

export interface SocialLinkItem {
  platform: string;
  label: string;
  href: string;
}

export interface FooterData {
  brand: BrandConfig;
  backgroundImage: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: LinkItem[];
  servicesTitle: string;
  serviceLinks: string[];
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterSuccessPrefix: string;
  newsletterSuccessSuffix: string;
  followLabel: string;
  socialLinks: SocialLinkItem[];
  legalLinks: LinkItem[];
}

export interface PageHeroData {
  bannerImage: string;
}

export interface HeroPill {
  label: string;
  href: string;
  icon: string;
}

export interface HeroBannerData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  description: string;
  backgroundImage: string;
  pills: HeroPill[];
}

export interface FeatureCardItem {
  title: string;
  desc: string;
  icon: string;
}

export interface AboutPageData {
  bannerTitle: string;
  breadcrumbLabel: string;
  story: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: string[];
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt: string;
  };
  visionMissionHeader: {
    eyebrow: string;
    title: string;
    description: string;
  };
  vision: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    points: string[];
  };
  mission: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    points: string[];
  };
  whyChooseUs: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    items: FeatureCardItem[];
  };
  ctaBanner: CtaBannerData;
}

export interface AboutUsData {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  page?: AboutPageData;
}

export interface WhyChooseUsComparisonRow {
  aspect: string;
  traditional: string;
  agrivanta: string;
}

export interface WhyChooseUsPageData {
  impactStats: ServiceMetric[];
  comparison: {
    eyebrow: string;
    title: string;
    rows: WhyChooseUsComparisonRow[];
  };
}

export interface WhyChooseUsData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: FeatureCardItem[];
  page?: WhyChooseUsPageData;
}

export interface ServiceMetric {
  label: string;
  value: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceOutcome {
  farm: string;
  metric: string;
  quote: string;
  image: string;
}

export interface ServiceItem {
  slug: string;
  href: string;
  title: string;
  badge: string;
  image: string;
  shortDesc: string;
  icon: string;
  details: string;
  deliverables: string[];
  metrics: ServiceMetric[];
  benefits: FeatureCardItem[];
  processImage: string;
  processSteps: ServiceStep[];
  crops: string[];
  outcome: ServiceOutcome;
}

export interface ServicesPageData {
  pageTitle: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  cardCtaLabel: string;
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ServiceStep[];
  };
}

export interface ServicesData {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  services: ServiceItem[];
  page?: ServicesPageData;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  crop: string;
  image: string;
}

export interface TestimonialsData {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  items: TestimonialItem[];
}

export interface BlogSectionItem {
  heading: string;
  points: string[];
}

export interface BlogPost {
  slug: string;
  href: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  secondaryImage: string;
  readTime: string;
  author: string;
  content: string[];
  fieldTip: string;
  sections: BlogSectionItem[];
  keyTakeaways: string[];
}

export interface BlogPageData {
  pageTitle: string;
  eyebrow: string;
  heading: string;
  description: string;
}

export interface BlogNewsData {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  readMoreLabel: string;
  posts: BlogPost[];
  page?: BlogPageData;
}

export interface CtaBannerData {
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export interface FaqItem {
  category?: string;
  q: string;
  a: string;
}

export interface GalleryItem {
  title: string;
  category: string;
  image: string;
}

export interface CareerRole {
  title: string;
  dept: string;
  location: string;
  type: string;
  summary: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  education: string;
  bio: string;
  quote: string;
  image: string;
  specialties: string[];
  achievements: string[];
  overview: string[];
  impactStats: ServiceMetric[];
  focusAreas: { title: string; desc: string }[];
}

export interface SolutionItem {
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
  image: string;
  badge: string;
  highlights: string[];
  metrics: ServiceMetric[];
}

export interface SolutionsData {
  pageTitle: string;
  heading: string;
  subheading: string;
  cardLabel: string;
  items: SolutionItem[];
}

export interface SustainabilityData {
  pageTitle: string;
  stats: ServiceMetric[];
  commitmentsTitle: string;
  commitments: string[];
}

export interface ProductItem {
  slug: string;
  href: string;
  name: string;
  category: string;
  price: string;
  image: string;
  summary: string;
  specs: string[];
}

export interface ProductsData {
  items: ProductItem[];
}

export interface CaseStudyItem {
  farm: string;
  location: string;
  crop: string;
  metric: string;
  summary: string;
  image: string;
}

export interface ResourcesData {
  pageTitle: string;
  eyebrow: string;
  title: string;
  description: string;
  cards: { title: string; href: string; desc: string }[];
  caseStudies: CaseStudyItem[];
}

export interface CareersData {
  pageTitle: string;
  eyebrow: string;
  introTitle: string;
  introDescription: string;
  introImage: string;
  perks: string[];
  heading: string;
  subheading: string;
  applyLabel: string;
  roles: CareerRole[];
}

export interface GetInTouchData {
  pageTitle: string;
  eyebrow: string;
  heading: string;
  description: string;
  benefits: string[];
  consultationTypes: string[];
  successTitle: string;
  successDescription: string;
}

export interface ContactFormData {
  fullNameLabel: string;
  fullNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  farmSizeLabel: string;
  farmSizePlaceholder: string;
  interestLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
}

export interface ContactData {
  pageTitle: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  imageEyebrow: string;
  imageTitle: string;
  imageSubtitle: string;
  successTitle: string;
  successDescription: string;
  interests: string[];
  form: ContactFormData;
  getInTouch: GetInTouchData;
}

export interface GalleryData {
  pageTitle: string;
  eyebrow: string;
  heading: string;
  description: string;
  items: GalleryItem[];
}

export interface MissionVisionData {
  coreValues: {
    eyebrow: string;
    title: string;
    description: string;
    items: FeatureCardItem[];
  };
}

export interface TeamPageData {
  pageTitle: string;
  eyebrow: string;
  heading: string;
  description: string;
  members: TeamMember[];
}

export interface AgriVantaSections {
  Global?: { variants: { AgriVantaGlobal1: GlobalData } };
  Header?: { variants: { AgriVantaHeader1: HeaderData } };
  PageHero?: { variants: { AgriVantaPageHero1: PageHeroData } };
  HeroBanner?: { variants: { AgriVantaHeroBanner1: HeroBannerData } };
  AboutUs?: { variants: { AgriVantaAboutUs1: AboutUsData } };
  WhyChooseUs?: { variants: { AgriVantaWhyChooseUs1: WhyChooseUsData } };
  Services?: { variants: { AgriVantaServices1: ServicesData } };
  Testimonials?: { variants: { AgriVantaTestimonials1: TestimonialsData } };
  BlogNews?: { variants: { AgriVantaBlogNews1: BlogNewsData } };
  CtaBanner?: { variants: { AgriVantaCtaBanner1: CtaBannerData } };
  Solutions?: { variants: { AgriVantaSolutions1: SolutionsData } };
  Products?: { variants: { AgriVantaProducts1: ProductsData } };
  Faqs?: { variants: { AgriVantaFaqs1: { items: FaqItem[] } } };
  Sustainability?: { variants: { AgriVantaSustainability1: SustainabilityData } };
  Resources?: { variants: { AgriVantaResources1: ResourcesData } };
  Careers?: { variants: { AgriVantaCareers1: CareersData } };
  Contact?: { variants: { AgriVantaContact1: ContactData } };
  Gallery?: { variants: { AgriVantaGallery1: GalleryData } };
  Team?: { variants: { AgriVantaTeam1: TeamPageData } };
  MissionVision?: { variants: { AgriVantaMissionVision1: MissionVisionData } };
  Footer?: { variants: { AgriVantaFooter1: FooterData } };
}

export interface AgriVantaTemplateData {
  categories: {
    AgriVanta: {
      templateComponents: any;
      sections: AgriVantaSections;
    };
  };
}

export const agrivantaData = rawJsonData as unknown as AgriVantaTemplateData;
export const sectionsData = agrivantaData.categories.AgriVanta.sections;

// ---------------------------------------------------------------------------
// Component sectionProps (Mavelle-style { data?: ... } props)
// ---------------------------------------------------------------------------

export interface NavbarSectionProps {
  data?: HeaderData;
}

export interface FooterSectionProps {
  data?: FooterData;
  globalData?: GlobalData;
}

export interface PageHeroSectionProps {
  title: string;
  breadcrumbs: { label: string; href?: string }[];
  bannerImage?: string;
}

export interface HeroSectionProps {
  data?: HeroBannerData;
}

export interface AboutSplitSectionProps {
  data?: AboutUsData;
}

export interface WhyChooseUsSectionProps {
  data?: WhyChooseUsData;
  theme?: "light" | "dark";
}

export interface ServicesSectionProps {
  data?: ServicesData;
}

export interface TestimonialsSectionProps {
  data?: TestimonialsData;
}

export interface BlogPreviewSectionProps {
  data?: BlogNewsData;
}

export interface CtaBannerSectionProps {
  data?: CtaBannerData;
}

export interface SolutionsSectionProps {
  data?: SolutionsData;
}

export interface ProductsSectionProps {
  data?: ProductsData;
}

export interface FaqsSectionProps {
  data?: { items: FaqItem[] };
}

export interface SustainabilitySectionProps {
  data?: SustainabilityData;
}

export interface ResourcesSectionProps {
  data?: ResourcesData;
}

export interface CareersSectionProps {
  data?: CareersData;
}

export interface ContactSectionProps {
  data?: ContactData;
}

export interface GetInTouchSectionProps {
  data?: GetInTouchData;
}

export interface GallerySectionProps {
  data?: GalleryData;
}

export interface TeamSectionProps {
  data?: TeamPageData;
}

export interface MissionVisionSectionProps {
  data?: MissionVisionData;
}

export interface ServicesDetailSectionProps {
  data?: ServiceItem;
}

export interface BlogDetailSectionProps {
  data?: BlogPost;
}

export interface TeamDetailSectionProps {
  data?: TeamMember;
}

export interface SectionProps {
  Navbar: NavbarSectionProps;
  Footer: FooterSectionProps;
  PageHero: PageHeroSectionProps;
  Hero: HeroSectionProps;
  About: AboutSplitSectionProps;
  WhyChooseUs: WhyChooseUsSectionProps;
  Services: ServicesSectionProps;
  ServiceDetail: ServicesDetailSectionProps;
  Testimonials: TestimonialsSectionProps;
  BlogNews: BlogPreviewSectionProps;
  BlogDetail: BlogDetailSectionProps;
  CtaBanner: CtaBannerSectionProps;
  Solutions: SolutionsSectionProps;
  Products: ProductsSectionProps;
  Faqs: FaqsSectionProps;
  Sustainability: SustainabilitySectionProps;
  Resources: ResourcesSectionProps;
  Careers: CareersSectionProps;
  Contact: ContactSectionProps;
  GetInTouch: GetInTouchSectionProps;
  Gallery: GallerySectionProps;
  Team: TeamSectionProps;
  TeamDetail: TeamDetailSectionProps;
  MissionVision: MissionVisionSectionProps;
}
