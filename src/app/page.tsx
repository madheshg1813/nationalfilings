import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { PortalStrip } from "@/components/sections/PortalStrip";
import { Services } from "@/components/sections/Services";
import { Licences } from "@/components/sections/Licences";
import { WhyUs } from "@/components/sections/WhyUs";
import { Comparison } from "@/components/sections/Comparison";
import { Audiences } from "@/components/sections/Audiences";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { PlatformProfiles } from "@/components/sections/PlatformProfiles";
import { RecentActivity } from "@/components/sections/RecentActivity";
import { Faq } from "@/components/sections/Faq";
import { LeadCta } from "@/components/blocks/LeadCta";
import { Footer } from "@/components/sections/Footer";
import { MobileCtaBar } from "@/components/sections/MobileCtaBar";
import { PageSchema } from "@/components/PageSchema";
import { definePage } from "@/lib/page";
import { finalCta } from "@/lib/home";
import { servicesItemList } from "@/lib/schema";
import { testimonials, visible } from "@/lib/proof";
import { getGoogleReviews } from "@/lib/google-reviews";

const page = definePage({
  path: "/",
  title: "Business Registration, GST & Tax Services | National Filings",
  description: "Company registration, GST returns, income tax and business licences handled by expert consultants. Clear fees and on-time filing across India.",
  headline: "Business Registration, Tax & Compliance - Managed by Experts",
});
export const metadata = page.metadata;

export default async function HomePage() {
  const google = await getGoogleReviews(); // null until GOOGLE_PLACES_API_KEY is set
  const hasReviews = Boolean(google?.reviews.length) || visible(testimonials).length > 0;
  return (
    <>
      <PageSchema page={page} extra={[servicesItemList()]} />
      <Header />
      <main>
        <Hero />
        <PortalStrip />
        <Services />
        <Licences />
        <WhyUs />
        <Comparison />
        <Audiences />
        <Process />
        <Testimonials google={google} />
        {/* Same cream band as the testimonials, so it reads as their verification layer */}
        <PlatformProfiles continued={hasReviews} google={google} />
        <RecentActivity />
        <Faq className="bg-cream-soft" />
        <LeadCta title={finalCta.title} sub={finalCta.sub} message={finalCta.whatsapp.message} page="/" google={google} />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
