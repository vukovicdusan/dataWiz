import BackToTop from "@/components/BackToTop";
import CalendlyBadgeWidget from "@/components/CalendlyBadgeWidget";
import CtaSection from "@/components/sections/CtaSection";
import Shapedivider from "@/components/Shapedivider";
import ShapedividerDark from "@/components/ShapedividerDark";
import Wrapper from "@/components/Wrapper";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import KpiCounter from "@/components/KpiCounter";
import {
  CASE_STUDY_TYPE_LABELS,
  getCaseStudyListByCategory,
  type CaseStudyListItem,
} from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "DataWiz - Tracking Success Stories ",
  description:
    "Welcome to DataWiz, where data meets insight and transforms your digital world.",
  verification: {
    other: { "facebook-domain-verification": "xr5b757smcignim4zuexkq0b2guxko" },
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

// Average of one headline metric across the case studies that report it.
function averageKpi(caseStudies: CaseStudyListItem[], title: string) {
  const values = caseStudies.flatMap((item) =>
    item.featuredKpis.filter((kpi) => kpi.title === title).map((kpi) => kpi.number),
  );

  if (values.length === 0) {
    return null;
  }

  return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10;
}

// "Marahlago (marahlago.com) is ..." -> "Marahlago is ..." for the short list blurb.
function listIntro(intro?: string) {
  return intro?.replace(/\s*\([a-z0-9.-]+\.[a-z]{2,}\)/i, "");
}

const TrackingSuccessStories = async () => {
  const caseStudies = await getCaseStudyListByCategory("tracking");
  const stats = [
    { title: "Case Studies", number: caseStudies.length, decimals: 0 },
    { title: "Avg. Data Accuracy", number: averageKpi(caseStudies, "Data Accuracy"), afterNumber: "%" },
    {
      title: "Avg. Accuracy Improvement",
      number: averageKpi(caseStudies, "Accuracy Improvement"),
      beforeNumber: "+",
      afterNumber: "%",
    },
    {
      title: "Avg. Attribution Improvement",
      number: averageKpi(caseStudies, "Attribution Improvement"),
      beforeNumber: "+",
      afterNumber: "%",
    },
  ].filter((stat): stat is typeof stat & { number: number } => stat.number !== null);

  return (
    <Wrapper>
      <section className="py-10 mt-10">
        <h1 className="text-5xl mb-3 font-bold uppercase text-center">
          Tracking Success Stories
        </h1>
        <p className="mb-10 text-center text-lg text-white/75">
          <span className="font-bold text-green-600">{caseStudies.length} brands</span> trust
          DataWiz with their tracking
        </p>

        <div className="mb-14 flex flex-wrap justify-center gap-4">
          {stats.map((stat) => (
            <KpiCounter
              key={stat.title}
              size={"sm"}
              beforeNumber={stat.beforeNumber}
              number={stat.number}
              decimals={stat.decimals}
              afterNumber={stat.afterNumber}
              title={stat.title}
              color={"text-green-600"}
            />
          ))}
        </div>

        <div className="flex flex-col gap-6">
          {caseStudies.map((item) => (
            <Link
              key={item.slug}
              href={`/case-studies/tracking/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-solid border-transparent bg-secondaryAccent transition-all duration-300 hover:-translate-y-2 hover:border-white lg:flex-row lg:even:flex-row-reverse"
            >
              {/* The original card */}
              <div className="flex flex-col items-center gap-5 p-4 sm:p-6 lg:w-[37rem] lg:shrink-0">
                <div className="flex gap-4 items-center justify-between w-full">
                  <Image
                    src={item.logo}
                    width={60}
                    height={60}
                    alt={`${item.name} logo`}
                    className="object-contain flex-shrink-0 rounded-full"
                  />
                  <h4 className="font-bold text-xl">{item.name}</h4>
                  <span className="flex gap-2 ml-auto">
                    Read More
                    <svg className="w-[24px] h-[24px] group-hover:translate-x-1 transition-transform">
                      <use xlinkHref={`/images/sprite.svg#button-arrow`}></use>
                    </svg>
                  </span>
                </div>

                <div className="flex gap-3 flex-wrap sm:flex-nowrap justify-center">
                  {item.featuredKpis.map((kpi) => (
                    <KpiCounter
                      key={kpi.title}
                      size={"sm"}
                      beforeNumber={kpi.beforeNumber}
                      decimals={kpi.decimals}
                      number={kpi.number}
                      afterNumber={kpi.afterNumber}
                      title={kpi.title}
                      color={"text-green-600"}
                    />
                  ))}
                </div>
              </div>

              {/* Description extension; sides alternate on desktop */}
              <div className="flex flex-1 flex-col justify-center gap-3 border-t border-white/10 bg-white/[0.03] p-6 sm:px-8 lg:border-l lg:border-t-0 lg:group-even:border-l-0 lg:group-even:border-r">
                <div className="flex flex-wrap gap-2">
                  {item.platform ? (
                    <span className="rounded-full bg-primaryAccent/20 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#9db8ff]">
                      {item.platform}
                    </span>
                  ) : null}
                  <span className="rounded-full bg-green-600/20 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#7ee2a2]">
                    {CASE_STUDY_TYPE_LABELS[item.type]}
                  </span>
                </div>
                {item.intro ? (
                  <p className="line-clamp-4 leading-relaxed text-white/80">
                    {listIntro(item.intro)}
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Shapedivider
        classProp={"translate-y-[5px] w-screen ml-[50%] -translate-x-1/2"}
      />
      <div className="bg-secondaryAccent translate-y-1 w-screen ml-[50%] -translate-x-1/2 ">
        <CtaSection />
        <ShapedividerDark
          classProp={"translate-y-1 w-screen ml-[50%] -translate-x-1/2"}
        />
      </div>

      <BackToTop />
      <CalendlyBadgeWidget />
    </Wrapper>
  );
};

export default TrackingSuccessStories;
