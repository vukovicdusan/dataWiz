import CaseStudyPage from "@/components/case-study/tracking/CaseStudyPage";
import {
  generateCaseStudyStaticParams,
  getCaseStudyBySlug,
} from "@/lib/caseStudies";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type TrackingCaseStudyPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return generateCaseStudyStaticParams();
}

export async function generateMetadata({
  params,
}: TrackingCaseStudyPageProps): Promise<Metadata> {
  const caseStudy = await getCaseStudyBySlug(params.slug);

  if (caseStudy) {
    return {
      title: caseStudy.metaTitle ?? `DataWiz - Success Stories - ${caseStudy.name}`,
      description:
        caseStudy.metaDescription ??
        "Welcome to DataWiz, where data meets insight and transforms your digital world.",
      verification: {
        other: {
          "facebook-domain-verification": "xr5b757smcignim4zuexkq0b2guxko",
        },
      },
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
        },
      },
    };
  }

  return {
    title: "DataWiz - Tracking Success Stories",
  };
}

const TrackingCaseStudyPage = async ({ params }: TrackingCaseStudyPageProps) => {
  const caseStudy = await getCaseStudyBySlug(params.slug);

  if (caseStudy) {
    return <CaseStudyPage caseStudy={caseStudy} />;
  }

  notFound();
};

export default TrackingCaseStudyPage;
