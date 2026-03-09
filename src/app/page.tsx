"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Globe, MapPin, Package, Shield, Mail, Star } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="large"
      background="circleGradient"
      cardStyle="soft-shadow"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Zenith Global Exports"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Products", id: "products" },
            { name: "Why Choose Us", id: "why-zenith" },
            { name: "Export Process", id: "process" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Request Quote",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitKpi
          title="Trusted Global Supplier of Premium Export Products"
          description="Bulk supply of agricultural commodities, herbal products, pharmaceuticals, and food ingredients for international markets. Exporting to 15+ countries with strict quality control and reliable delivery."
          tag="Professional Import & Export"
          tagIcon={Globe}
          background={{ variant: "plain" }}
          kpis={[
            { value: "15+", label: "Countries Served" },
            { value: "50+", label: "Global Clients" },
            { value: "99.8%", label: "Order Accuracy" }
          ]}
          enableKpiAnimation={true}
          buttons={[
            { text: "Request Bulk Quote", href: "#contact" },
            { text: "View Products", href: "#products" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/people-taking-care-warehouse-logistics_23-2149128340.jpg"
          imageAlt="Global export operations"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="global-reach" data-section="global-reach">
        <MetricSplitMediaAbout
          title="Global Export Expertise"
          description="Zenith Global Exports leverages a strong sourcing network and strict quality control to deliver reliable bulk supply to international importers and distributors across North America, Europe, Middle East, and Asia-Pacific regions."
          tag="Our Reach"
          tagIcon={MapPin}
          metrics={[
            { value: "15+", title: "Export Markets" },
            { value: "50+", title: "International Clients" }
          ]}
          imageSrc="http://img.b2bpic.net/free-vector/map-with-coronavirus_23-2148489262.jpg"
          imageAlt="Global export markets map"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Product Categories"
          description="Explore our complete range of export commodities available for bulk procurement"
          tag="Core Offerings"
          tagIcon={Package}
          products={[
            {
              id: "agricultural",              name: "Agricultural Products",              price: "Bulk Available",              variant: "Premium Quality",              imageSrc: "http://img.b2bpic.net/free-photo/world-food-day-celebration-with-world-ball-globe-surrounded-by-food_23-2151794080.jpg",              imageAlt: "Agricultural commodities export"
            },
            {
              id: "food-spices",              name: "Food & Spices",              price: "Bulk Available",              variant: "Grade A Quality",              imageSrc: "http://img.b2bpic.net/free-photo/beans-soybeans-shop-counter_1398-3952.jpg",              imageAlt: "Food and spice export products"
            },
            {
              id: "herbal",              name: "Herbal & Ayurvedic Products",              price: "Bulk Available",              variant: "Certified Organic",              imageSrc: "http://img.b2bpic.net/free-photo/woman-looking-different-goodies-local-producer_23-2149110830.jpg",              imageAlt: "Herbal products export"
            },
            {
              id: "pharma",              name: "Pharmaceuticals",              price: "Bulk Available",              variant: "GMP Compliant",              imageSrc: "http://img.b2bpic.net/free-photo/pharmacy-shelves-filled-with-packages-pills-modern-medicine-containers-medicaments-supplements-empty-health-care-shop-with-drugs-bottles-pharmaceutical-products_482257-60606.jpg",              imageAlt: "Pharmaceutical export products"
            },
            {
              id: "organic-manure",              name: "Organic Manure",              price: "Bulk Available",              variant: "Eco-Friendly",              imageSrc: "http://img.b2bpic.net/free-photo/lovely-woman-transplanting-flowers-home_158595-5610.jpg",              imageAlt: "Organic manure bulk supply"
            }
          ]}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-zenith" data-section="why-zenith">
        <FeatureCardSix
          title="Why Choose Zenith Global Exports"
          description="Comprehensive export solutions backed by quality assurance and customer commitment"
          features={[
            {
              id: 1,
              title: "Competitive Wholesale Pricing",              description: "Industry-leading bulk rates without compromising on product quality or service excellence",              imageSrc: "http://img.b2bpic.net/free-photo/savings-jar-with-mini-shopping-cart_23-2148081042.jpg"
            },
            {
              id: 2,
              title: "International Logistics",              description: "Reliable air and sea shipping with complete documentation support to your destination port",              imageSrc: "http://img.b2bpic.net/free-photo/plane-cardboard-boxes-high-angle_23-2149853125.jpg"
            },
            {
              id: 3,
              title: "Strict Quality Control",              description: "Laboratory testing and quality assurance at every stage of production and packaging",              imageSrc: "http://img.b2bpic.net/free-photo/doctor-performing-medical-research-lab_23-2149335696.jpg"
            },
            {
              id: 4,
              title: "Fast Order Processing",              description: "Quick turnaround from quote to shipment with efficient order management systems",              imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3871.jpg"
            },
            {
              id: 5,
              title: "OEM & Private Labeling",              description: "Customization options for branding, packaging, and product formulations available",              imageSrc: "http://img.b2bpic.net/free-photo/two-happy-workers-working-machine-communicating-with-senior-businessman-who-is-overseeing-them-industrial-building_637285-4190.jpg"
            },
            {
              id: 6,
              title: "Export Documentation",              description: "Complete assistance with certificates of origin, compliance documents, and export licenses",              imageSrc: "http://img.b2bpic.net/free-photo/men-with-suit-analyzing-results-some-papers-while-writting-laptop_1232-1166.jpg"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="process" data-section="process">
        <MetricCardEleven
          title="Export Process"
          description="Our streamlined process from inquiry to international delivery"
          metrics={[
            {
              id: "1",              value: "Step 1",              title: "Inquiry Received",              description: "Submit your bulk requirements and specifications",              imageSrc: "http://img.b2bpic.net/free-photo/young-support-customer-woman-talking-into-headset-microphone-with-call-center-customer-while-working-startup-company-office-caucasian-female-consultant-providing-telemarketing-service_482257-28282.jpg"
            },
            {
              id: "2",              value: "Step 2",              title: "Quotation Provided",              description: "Detailed pricing and terms tailored to your order",              imageSrc: "http://img.b2bpic.net/free-vector/mechanic-invoice-with-costs_23-2148707618.jpg"
            },
            {
              id: "3",              value: "Step 3",              title: "Order Confirmation",              description: "Agreement finalized with payment and delivery terms",              imageSrc: "http://img.b2bpic.net/free-photo/i-m-posting-this-picture-business-social-media-young-man-taking-picture-thank-you-note-package-customer_662251-2156.jpg"
            },
            {
              id: "4",              value: "Step 4",              title: "Production & Packaging",              description: "Quality-assured manufacturing and specialized packaging",              imageSrc: "http://img.b2bpic.net/free-photo/industrial-workers-uniform-safety-equipment-relaxing-break-drinking-coffee-talking-inside-factory_342744-92.jpg"
            },
            {
              id: "5",              value: "Step 5",              title: "International Shipping",              description: "Customs clearance and delivery to your destination",              imageSrc: "http://img.b2bpic.net/free-vector/hand-drawn-international-trade_23-2149164061.jpg"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="certifications" data-section="certifications">
        <SocialProofOne
          title="Certifications & Compliance"
          description="Industry-recognized certifications ensuring product quality and export standards"
          tag="Trust Indicators"
          tagIcon={Shield}
          names={[
            "ISO Certification",            "GMP Compliance",            "Lab Test Reports",            "Export License Verified",            "Quality Assured",            "Customs Approved",            "FSSAI Certified"
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          showCard={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="Client Testimonials"
          description="Trusted by international buyers for consistent quality and reliable service"
          tag="Client Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",              name: "John Davidson",              handle: "@johndavidson",              testimonial: "Reliable bulk supplier with consistent product quality. Their export documentation process is seamless and professional.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-entrepreneur-with-co-workers-background_1098-3921.jpg"
            },
            {
              id: "2",              name: "Maria Rodriguez",              handle: "@mariar",              testimonial: "Excellent customer service and timely delivery. Zenith has become our trusted partner for pharmaceutical exports.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiley-businesswoman-posing-outdoors_23-2148767054.jpg"
            },
            {
              id: "3",              name: "Ahmed Hassan",              handle: "@ahassan",              testimonial: "Great pricing on bulk orders and superior quality control. Highly recommended for Middle East distributors.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-cozy-office_23-2149739353.jpg"
            },
            {
              id: "4",              name: "Sarah Chen",              handle: "@schen",              testimonial: "Professional export team that handles all documentation. Perfect for scaling import operations in Asia.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/cheerful-asian-businesswoman-smiling-closeup-portrait-jobs-career-campaign_53876-128976.jpg"
            },
            {
              id: "5",              name: "Michael O'Brien",              handle: "@mobrienco",              testimonial: "Outstanding logistics support and competitive wholesale rates. Zenith delivers quality at scale.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3830.jpg"
            },
            {
              id: "6",              name: "Elena Kovacs",              handle: "@elenak",              testimonial: "Fast processing and reliable shipping. We've never had quality issues or delivery delays with Zenith.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiley-front-view-business-man_23-2148763836.jpg"
            }
          ]}
          showRating={true}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Request a Bulk Export Quote"
          ctaDescription="Connect with our export specialists to get competitive pricing for your bulk import needs. We respond within 24 hours."
          ctaButton={{
            text: "Get Quote Now",            href: "mailto:sales@zenithglobalexports.com?subject=Bulk%20Export%20Inquiry"
          }}
          ctaIcon={Mail}
          faqs={[
            {
              id: "1",              title: "What is the minimum order quantity?",              content: "MOQ varies by product category. Agricultural commodities typically start at 500kg, while pharmaceuticals and herbal products may have different minimums. Contact our sales team for specific product requirements."
            },
            {
              id: "2",              title: "What export documentation do you provide?",              content: "We provide complete export documentation including certificates of origin, invoices, packing lists, quality certificates, and help with customs clearance. All documents are prepared according to international standards."
            },
            {
              id: "3",              title: "What are your shipping options?",              content: "We offer both air and sea freight options depending on your timeline and budget. Typical delivery times are 4-10 days by air or 2-4 weeks by sea to major international ports."
            },
            {
              id: "4",              title: "Do you offer OEM or private labeling?",              content: "Yes, we provide comprehensive OEM and private labeling services. Minimum orders apply, and custom packaging options are available for bulk quantities."
            },
            {
              id: "5",              title: "How can I verify product quality?",              content: "All products undergo strict laboratory testing. We provide detailed quality certificates, third-party lab reports, and can arrange product samples for pre-purchase inspection."
            }
          ]}
          useInvertedBackground={true}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Zenith Global Exports"
          columns={[
            {
              title: "Product Categories",              items: [
                { label: "Agricultural Products", href: "#products" },
                { label: "Food & Spices", href: "#products" },
                { label: "Herbal & Ayurvedic", href: "#products" },
                { label: "Pharmaceuticals", href: "#products" },
                { label: "Organic Manure", href: "#products" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#why-zenith" },
                { label: "Export Process", href: "#process" },
                { label: "Certifications", href: "#certifications" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Export Services",              items: [
                { label: "Bulk Inquiry", href: "#contact" },
                { label: "Request Quote", href: "#contact" },
                { label: "Documentation Support", href: "#contact" },
                { label: "Shipping Info", href: "#process" }
              ]
            }
          ]}
          copyrightText="© 2025 Zenith Global Exports. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
