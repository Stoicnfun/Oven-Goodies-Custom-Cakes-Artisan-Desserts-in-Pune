import OGNavbar from "@/components/OGNavbar";
import OGHero from "@/components/OGHero";
import OGMarquee from "@/components/OGMarquee";
import OGStory from "@/components/OGStory";
import OGProcess from "@/components/OGProcess";
import OGGoodies from "@/components/OGGoodies";
import OGBanner from "@/components/OGBanner";
import OGReviews from "@/components/OGReviews";
import OGContact from "@/components/OGContact";
import OGFooter from "@/components/OGFooter";
import OGWhatsApp from "@/components/OGWhatsApp";

const Index = () => (
  <div className="min-h-screen bg-background">
    <OGNavbar />
    <OGHero />
    <OGMarquee />
    <OGStory />
    <OGProcess />
    <OGGoodies />
    <OGBanner />
    <OGReviews />
    <OGContact />
    <OGFooter />
    <OGWhatsApp />
  </div>
);

export default Index;
