
import React from "react";
import { useParams } from "react-router-dom";
import ServicePage from "../components/ServicePage";
import { SEO_DATA } from "../data/seoData";

const SERVICES = {
  "vedic-astrology": {
    seo: SEO_DATA.vedic,
    heading: "Vedic Astrology Consultation",
    subtitle: "Discover traditional Vedic astrology and personalised birth chart guidance.",
    introduction: "Vedic astrology is a traditional system of interpreting planetary positions and their relationship with different aspects of life. ASTROSWATHI offers personalised consultations based on individual birth details.",
    sections: [
      {
        title: "What Is Vedic Astrology?",
        content: "Vedic astrology studies planetary placements, zodiac signs, houses and dashas to interpret an individual's birth chart."
      },
      {
        title: "What Can a Consultation Cover?",
        content: "A consultation can explore career, relationships, finances, personal development and important life periods."
      },
      {
        title: "How to Prepare for Your Consultation",
        content: "Keep your date of birth, accurate birth time and birthplace ready for your consultation."
      }
    ]
  },

  "yearly-kundli-analysis": {
    seo: SEO_DATA.yearly,
    heading: "Yearly Kundli Analysis",
    subtitle: "Personalised astrological insights for the next 12 months.",
    introduction: "A yearly Kundli analysis explores your birth chart and relevant planetary periods to provide guidance for the coming year.",
    sections: [
      {
        title: "What Is a Yearly Kundli Analysis?",
        content: "It is a personalised interpretation of your horoscope for a selected year, including relevant planetary transits and dasha periods."
      },
      {
        title: "What Areas Are Covered?",
        content: "Career, relationships, finances, family and significant personal developments can be discussed."
      },
      {
        title: "Birth Details Required",
        content: "Your date of birth, birth time and birthplace are required for a personalised analysis."
      }
    ]
  },

  "kundli-matching": {
    seo: SEO_DATA.matching,
    heading: "Online Kundli Matching",
    subtitle: "Traditional Vedic horoscope compatibility guidance.",
    introduction: "Kundli matching is a traditional Vedic astrology practice used to examine horoscope compatibility before marriage.",
    sections: [
      {
        title: "Understanding Kundli Matching",
        content: "The process traditionally considers planetary placements, Ashtakoota matching and other relevant horoscope factors."
      },
      {
        title: "Why Is Kundli Matching Performed?",
        content: "Families traditionally use horoscope matching as one aspect of marriage compatibility assessment."
      },
      {
        title: "Information Required",
        content: "Birth date, birth time and birthplace of both individuals are needed."
      }
    ]
  },

  "astrology-consultation": {
    seo: SEO_DATA.consultation,
    heading: "Online Astrology Consultation",
    subtitle: "Personalised astrology guidance from the comfort of your home.",
    introduction: "Connect with ASTROSWATHI for an individual astrology consultation covering the questions and life areas that matter to you.",
    sections: [
      {
        title: "Personalised Consultation",
        content: "Discuss your concerns and receive an interpretation based on your individual birth chart."
      },
      {
        title: "Topics You Can Discuss",
        content: "Career, relationships, finances, family and personal development."
      }
    ]
  },

  palmistry: {
    seo: SEO_DATA.palmistry,
    heading: "Palmistry & Palm Reading",
    subtitle: "Explore traditional palmistry through a personalised consultation.",
    introduction: "Palmistry is a traditional practice involving the interpretation of palm features and lines.",
    sections: [
      {
        title: "Understanding Palmistry",
        content: "Traditional palmistry examines palm lines, shapes and other visible features."
      },
      {
        title: "Personalised Palm Reading",
        content: "Discuss your questions during a consultation with ASTROSWATHI."
      }
    ]
  },

  "vastu-consultation": {
    seo: SEO_DATA.vastu,
    heading: "Vastu Consultation",
    subtitle: "Personalised Vastu guidance for your home, office and business.",
    introduction: "ASTROSWATHI offers Vastu consultation to help understand the layout, orientation and spatial arrangement of residential and commercial spaces.",
    sections: [
      {
        title: "Vastu for Home",
        content: "Discuss room arrangements, directions, entrances and other aspects of your home."
      },
      {
        title: "Vastu for Office and Business",
        content: "Explore traditional Vastu principles for workplace layouts and commercial spaces."
      },
      {
        title: "Online Vastu Consultation",
        content: "Share relevant floor plans, directions and photographs to discuss your space remotely."
      }
    ]
  },

  "reiki-healing": {
    seo: SEO_DATA.reiki,
    heading: "Reiki Healing",
    subtitle: "Explore Reiki and personalised spiritual wellness sessions.",
    introduction: "Reiki is a complementary spiritual wellness practice involving gentle, focused energy-based techniques.",
    sections: [
      {
        title: "Understanding Reiki",
        content: "Learn about traditional Reiki principles and how a session is conducted."
      },
      {
        title: "Reiki Sessions",
        content: "Discuss session format, expectations and personal wellness goals before booking."
      }
    ]
  },

  "tantra-puja": {
    seo: SEO_DATA.tantra,
    heading: "Traditional Tantra Puja",
    subtitle: "Explore traditional spiritual practices and personalised guidance.",
    introduction: "ASTROSWATHI offers guidance related to traditional Tantra Puja practices.",
    sections: [
      {
        title: "Understanding Tantra Puja",
        content: "Explore the traditional background, purpose and practices associated with specific pujas."
      },
      {
        title: "Consultation and Guidance",
        content: "Discuss your requirements and understand the appropriate process before making a booking."
      }
    ]
  }
};

export default function ServicePages({ onBook }) {
  const { service } = useParams();
  const page = SERVICES[service];

  if (!page) {
    return <div className="p-20 text-center">Page not found.</div>;
  }

  return (
    <ServicePage
      {...page}
      onBook={onBook}
    />
  );
}
