import ShortenForm from "../components/ShortenForm";
import StatusPill from "../components/StatusPill";
import FeaturesSection from "../components/FeaturesSection";
import ServiceInfoSection from "../components/ServiceInfoSection";
import RoadmapSection from "../components/RoadmapSection";

// Single-page marketing + product entry point. Sections are scroll-targets
// for the navbar links (#features, #architecture, #roadmap).
export default function Home() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
        <div className="flex justify-center">
          <StatusPill />
        </div>
        <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-white">
          Shorten URLs at the{" "}
          <span className="bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent">
            edge
          </span>
          .
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-300 leading-relaxed">
          A tiny, production URL shortener. Writes go through Fastify and
          Postgres; reads are served from Cloudflare's global edge. No
          tracking, no cruft, no dashboards you don't need.
        </p>

        <div className="mt-10">
          <ShortenForm />
        </div>

        <p className="mt-4 text-xs text-slate-500">
          By shortening a URL you agree to our (forthcoming) terms.
        </p>
      </section>

      <FeaturesSection />
      <ServiceInfoSection />
      <RoadmapSection />
    </>
  );
}
