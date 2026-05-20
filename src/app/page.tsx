"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Palmer Racing"
      button={{
        text: "Call Now",
        href: "tel:334-560-4968",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="Professional Motorcycle Technician in Huntsville"
      description="Expert diagnostics, maintenance, and high-performance upgrades by Preston Palmer at Palmer Racing. Get your ride back on the road today."
      buttons={[
        {
          text: "Call Now",
          href: "tel:334-560-4968",
        },
        {
          text: "Get a Quote",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "h1",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E097zPHithie3Xm0RnC1YZ8Thu/uploaded-1779316266624-27f17bwg.jpg",
          imageAlt: "Motorcycle Service",
        },
        {
          id: "h2",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E097zPHithie3Xm0RnC1YZ8Thu/uploaded-1779316266624-auvr161k.jpg?_wi=1",
          imageAlt: "Bike Maintenance",
        },
        {
          id: "h3",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E097zPHithie3Xm0RnC1YZ8Thu/uploaded-1779316266625-sb9o2yyc.jpg?_wi=1",
          imageAlt: "Performance Tuning",
        },
        {
          id: "h4",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girl-with-long-hair-garage-repairing-motorcycle_1321-1391.jpg?_wi=1",
          imageAlt: "Engine Diagnostic",
        },
        {
          id: "h5",
          imageSrc: "http://img.b2bpic.net/free-photo/repairing-bicycle-wheel_1098-15534.jpg?_wi=1",
          imageAlt: "Tire Service",
        },
        {
          id: "h6",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-redhead-male-jeans-coverall-working-with-bicycle-wheel-repair-shop-worker-removes-bicycle-tire-workshop_613910-19567.jpg?_wi=1",
          imageAlt: "Race Prep",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Expert Care for Your Motorcycle"
      description="Preston Palmer brings years of dedicated racing and mechanical experience to every service job. From routine maintenance to complex engine troubleshooting, we treat your motorcycle like our own race bike. Located right here in Huntsville, AL, we ensure precision and reliability."
      buttons={[
        {
          text: "Contact Preston",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E097zPHithie3Xm0RnC1YZ8Thu/uploaded-1779316266624-auvr161k.jpg?_wi=2"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Oil & Filter Change",
          author: "Pro Service",
          description: "High-quality fluids and filters for long engine life.",
          tags: [
            "Maintenance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girl-with-long-hair-garage-repairing-motorcycle_1321-1391.jpg?_wi=2",
        },
        {
          id: "f2",
          title: "Tire Mount & Balance",
          author: "Pro Service",
          description: "Professional mounting and high-precision wheel balancing.",
          tags: [
            "Safety",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/repairing-bicycle-wheel_1098-15534.jpg?_wi=2",
        },
        {
          id: "f3",
          title: "Suspension Tuning",
          author: "Pro Service",
          description: "Customized setup for your handling preferences.",
          tags: [
            "Performance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-redhead-male-jeans-coverall-working-with-bicycle-wheel-repair-shop-worker-removes-bicycle-tire-workshop_613910-19567.jpg?_wi=2",
        },
      ]}
      title="Comprehensive Services"
      description="Professional maintenance tailored for street and track performance."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          handle: "@biker",
          testimonial: "Preston is the best mechanic in town. My bike runs better than ever.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-riding-her-motorcycle_23-2150704757.jpg",
        },
        {
          id: "2",
          name: "Sarah M.",
          handle: "@rider",
          testimonial: "Trustworthy service and fast turnaround. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-biker-travelling-mototrcycle_1303-22138.jpg",
        },
        {
          id: "3",
          name: "Mike J.",
          handle: "@racer",
          testimonial: "Great suspension tuning. He really knows his stuff.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-bearded-redhead-male-leather-jacket-holds-motorcycle-helmet-grey-background_613910-9915.jpg",
        },
        {
          id: "4",
          name: "Chris B.",
          handle: "@daily",
          testimonial: "Consistent, professional, and knowledgeable. My go-to tech.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-biker-girl-wearing-leather-jacket-helmet-with-her-arms-crossed-her-superbike-inside-bridge_613910-19481.jpg",
        },
        {
          id: "5",
          name: "Jessica L.",
          handle: "@street",
          testimonial: "Super professional and very fair pricing. Thanks Preston!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-satisfied-customer-making-ok-gesture_74855-3646.jpg",
        },
        {
          id: "6",
          name: "David W.",
          handle: "@track",
          testimonial: "Race-level expertise for my street bike. Unmatched service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-satisfied-happy-young-man-glasses-working-cafe-sitting-coworking-space-with-laptop-showing-thumbs-up-like-approve-smth-good-chatting-giving-online-lessons_1258-314620.jpg",
        },
      ]}
      showRating={true}
      title="Rider Approved"
      description="Hear what our local Huntsville riders say."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100+",
          description: "Bikes Serviced Annually",
        },
        {
          id: "m2",
          value: "5/5",
          description: "Avg. Customer Rating",
        },
        {
          id: "m3",
          value: "10+",
          description: "Years Experience",
        },
      ]}
      title="Reliability You Can Trust"
      description="Proven performance for your motorcycle service needs."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you work on all motorcycle brands?",
          content: "Yes, we handle service for most major motorcycle makes and models.",
        },
        {
          id: "q2",
          title: "How do I schedule an appointment?",
          content: "Simply call us at 334-560-4968 or send us an email.",
        },
        {
          id: "q3",
          title: "Do you offer race prep services?",
          content: "Absolutely, Palmer Racing specializes in track and race preparations.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Common questions about our motorcycle services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get a Quote"
      description="Call us at 334-560-4968 or submit your details and we'll be in touch."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help?",
        rows: 4,
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E097zPHithie3Xm0RnC1YZ8Thu/uploaded-1779316266625-sb9o2yyc.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Palmer Racing"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Maintenance",
              href: "#",
            },
            {
              label: "Repairs",
              href: "#",
            },
            {
              label: "Performance",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "334-560-4968",
              href: "tel:334-560-4968",
            },
            {
              label: "palmertracksideservice@gmail.com",
              href: "mailto:palmertracksideservice@gmail.com",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
