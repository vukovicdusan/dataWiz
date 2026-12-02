import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const contentDirectory = path.join(process.cwd(), "content", "case-studies");

const KpiSchema = z.object({
  title: z.string().min(1),
  number: z.number(),
  decimals: z.number().int().nonnegative().optional(),
  beforeNumber: z.string().optional(),
  afterNumber: z.string().optional(),
});

const ContentItemSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
});

const MetricDescriptionSchema = z.object({
  description: z.string().default(""),
});

const TableCellSchema = z.union([
  z.string(),
  z.number(),
  z.object({
    value: z.union([z.string(), z.number()]),
    tone: z.enum(["default", "red", "green", "blue", "yellow"]).optional(),
  }),
]);

const TableSchema = z.object({
  columns: z.array(z.string().min(1)).default([]),
  rows: z.array(z.object({ cells: z.array(TableCellSchema).default([]) })).default([]),
  footer: z
    .object({
      label: z.string().min(1),
      value: z.string().min(1),
      labelColSpan: z.number().int().positive().optional(),
      valueColSpan: z.number().int().positive().optional(),
    })
    .optional(),
});

const ChartSchema = z.object({
  labels: z.array(z.string().min(1)).default([]),
  values: z.array(z.number()).default([]),
  colors: z.array(z.string().min(1)).optional(),
  offsets: z.array(z.number()).optional(),
  cutout: z.string().optional(),
});

const ResultSectionSchema = z.object({
  title: z.string().min(1),
  items: z.array(ContentItemSchema).default([]),
  visual: z
    .enum(["table", "chart", "awesomeBooksTable1", "awesomeBooksTable2", "doughnutAB"])
    .optional(),
  table: TableSchema.optional(),
  chart: ChartSchema.optional(),
  reverse: z.boolean().optional(),
  note: z.string().optional(),
  hiddenMobileColumn: z.number().int().positive().optional(),
  hideFirstColumn: z.boolean().optional(),
});

const TestimonialSchema = z.object({
  quote: z.string().min(1),
  name: z.string().optional(),
  title: z.string().optional(),
});

const TemplateToneSchema = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.enum(["default", "red", "green", "blue", "yellow"]).optional(),
);

const TemplateMetricSchema = z.object({
  data_accuracy: z.string().default(""),
  // type: "improved"
  accuracy_improvement: z.string().default(""),
  attribution_improvement: z.string().default(""),
  // type: "implemented"
  accuracy_above_industry_avg: z.string().default(""),
  attribution_above_goal: z.string().default(""),
});

const TemplateOutcomeSchema = z.object({
  platform: z.string().default(""),
  health: z.string().optional(),
  baseline: z.string().default(""),
  baseline_tone: TemplateToneSchema,
  project_target: z.string().default(""),
  final_outcome: z.string().default(""),
  final_outcome_tone: TemplateToneSchema,
  uplift: z.string().default(""),
  uplift_tone: TemplateToneSchema,
  // type: "implemented"
  industry_average: z.string().default(""),
  above_industry: z.string().default(""),
  above_industry_tone: TemplateToneSchema,
  above_goal: z.string().default(""),
  above_goal_tone: TemplateToneSchema,
});

const TemplateAttributionSchema = z.object({
  project_outcomes: z.array(TemplateOutcomeSchema).default([]),
  consent_note: z.string().optional(),
  business_impact: z.array(ContentItemSchema).default([]),
});

const TemplateAdditionalImprovementsSchema = z.object({
  intro: z.string().optional(),
  items: z.array(ContentItemSchema).default([]),
});

const TemplateCaseStudySchema = z.object({
  client: z.string().min(1),
  slug: z.string().min(1),
  // "improved": we fixed an existing setup (baseline -> uplift).
  // "implemented": we built tracking from scratch (compared to industry average / goal).
  type: z.enum(["improved", "implemented"]).default("improved"),
  categories: z.array(z.string().min(1)).default(["Tracking"]),
  website: z.string().optional(),
  logo_file: z.string().min(1),
  top_metrics: TemplateMetricSchema.default({
    data_accuracy: "",
    accuracy_improvement: "",
    attribution_improvement: "",
    accuracy_above_industry_avg: "",
    attribution_above_goal: "",
  }),
  project_overview: z.object({
    meet_the_client: z.string().optional(),
    challenges: z.array(ContentItemSchema).default([]),
    objectives: z.array(ContentItemSchema).default([]),
    initial_setup: z.array(ContentItemSchema).default([]),
    solutions: z.array(ContentItemSchema).default([]),
    // type: "implemented"
    project_goals: z.array(ContentItemSchema).default([]),
    implementation: z.array(ContentItemSchema).default([]),
  }),
  project_results: z.object({
    understanding_metrics: z.array(MetricDescriptionSchema).default([]),
    data_accuracy: z.object({
      project_outcomes: z.array(TemplateOutcomeSchema).default([]),
      industry_average_note: z.string().optional(),
      consent_note: z.string().optional(),
      business_impact: z.array(ContentItemSchema).default([]),
    }),
    attribution_improvement: TemplateAttributionSchema.optional(),
    // type: "implemented"
    marketing_attribution: TemplateAttributionSchema.optional(),
    overcoming_tracking_restrictions: z.object({
      use_tracking_prevention: z.string().default(""),
      use_tracking_prevention_tone: TemplateToneSchema,
      other_tone: TemplateToneSchema,
      note: z.string().optional(),
      business_impact: z.array(ContentItemSchema).default([]),
      // Legacy location: older files nested additional improvements here.
      additional_improvements: TemplateAdditionalImprovementsSchema.optional(),
    }),
    additional_improvements: TemplateAdditionalImprovementsSchema.optional(),
  }),
  client_experience: z
    .object({
      review_text: z.string().optional(),
      client_name: z.string().optional(),
      client_position: z.string().optional(),
    })
    .optional(),
});

const CaseStudySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  category: z.string().default("tracking"),
  platform: z.string().optional(),
  type: z.enum(["improved", "implemented"]).default("improved"),
  logo: z.string().min(1),
  website: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  featuredKpis: z.array(KpiSchema).default([]),
  projectStats: z.array(KpiSchema).default([]),
  intro: z.string().optional(),
  challenges: z.array(ContentItemSchema).default([]),
  objectives: z.array(ContentItemSchema).default([]),
  initialSetup: z.array(ContentItemSchema).default([]),
  solutions: z.array(ContentItemSchema).default([]),
  overviewTitles: z
    .object({
      challenges: z.string().optional(),
      objectives: z.string().optional(),
      initialSetup: z.string().optional(),
      solutions: z.string().optional(),
    })
    .optional(),
  understandingMetrics: z.array(ContentItemSchema).default([]),
  additionalImprovements: z
    .object({
      intro: z.string().optional(),
      items: z.array(ContentItemSchema).default([]),
    })
    .optional(),
  results: z.array(ResultSectionSchema).default([]),
  testimonial: TestimonialSchema.optional(),
});

function normalizeLogoPath(logoFile: string): string {
  return logoFile.startsWith("/") ? logoFile : `/images/case-studies/Logos/${logoFile}`;
}

function normalizeWebsite(website?: string): string | undefined {
  const trimmed = website?.trim();

  if (!trimmed) {
    return undefined;
  }

  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function categoryFromTemplate(categories: string[]): string {
  return categories[0]?.toLowerCase().replace(/\s+/g, "-") ?? "tracking";
}

function metricToKpi(title: string, value: string): CaseStudyKpi | null {
  const match = value.match(/^([^0-9-]*)(-?\d+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return null;
  }

  return {
    title,
    beforeNumber: match[1] || undefined,
    number: Number(match[2]),
    decimals: match[2].split(".")[1]?.length ?? 0,
    afterNumber: match[3] || undefined,
  };
}

function optionalItem(title: string, description?: string): CaseStudyContentItem | null {
  return description ? { title, description } : null;
}

function metricToContentItem(metric: z.infer<typeof MetricDescriptionSchema>): CaseStudyContentItem | null {
  const description = metric.description.trim();

  if (!description) {
    return null;
  }

  const separatorIndex = description.indexOf(":");

  if (separatorIndex === -1) {
    return {
      title: "Metric",
      description,
    };
  }

  return {
    title: description.slice(0, separatorIndex).trim(),
    description: description.slice(separatorIndex + 1).trim(),
  };
}

function withTone(value: string, tone?: z.infer<typeof TemplateToneSchema>) {
  return tone && tone !== "default" ? { value, tone } : value;
}

function percentageValue(value: string): number {
  const match = value.match(/-?\d+(?:\.\d+)?/);

  return match ? Number(match[0]) : 0;
}

function normalizeTemplateCaseStudy(
  caseStudy: z.infer<typeof TemplateCaseStudySchema>,
): z.infer<typeof CaseStudySchema> {
  const understandingMetrics = caseStudy.project_results.understanding_metrics;
  const trackingPreventionValue =
    caseStudy.project_results.overcoming_tracking_restrictions.use_tracking_prevention;
  const trackingPrevention = percentageValue(trackingPreventionValue);
  const implemented = caseStudy.type === "implemented";
  const overview = caseStudy.project_overview;
  const attribution = implemented
    ? caseStudy.project_results.marketing_attribution
    : caseStudy.project_results.attribution_improvement;
  const additionalImprovements =
    caseStudy.project_results.additional_improvements ??
    caseStudy.project_results.overcoming_tracking_restrictions.additional_improvements;

  const metrics = caseStudy.top_metrics;
  const featuredKpis = (
    implemented
      ? [
          metricToKpi("Data Accuracy", metrics.data_accuracy),
          metricToKpi("Accuracy Above Industry Avg.", metrics.accuracy_above_industry_avg),
          metricToKpi("Attribution Above Goal", metrics.attribution_above_goal),
        ]
      : [
          metricToKpi("Data Accuracy", metrics.data_accuracy),
          metricToKpi("Accuracy Improvement", metrics.accuracy_improvement),
          metricToKpi("Attribution Improvement", metrics.attribution_improvement),
        ]
  ).filter((kpi): kpi is CaseStudyKpi => Boolean(kpi));

  const dataAccuracyTable = implemented
    ? {
        columns: ["PLATFORM", "INDUSTRY AVERAGE", "PROJECT TARGET", "FINAL OUTCOME", "ABOVE INDUSTRY"],
        rows: caseStudy.project_results.data_accuracy.project_outcomes.map((outcome) => ({
          cells: [
            outcome.platform,
            outcome.industry_average,
            outcome.project_target,
            withTone(outcome.final_outcome, outcome.final_outcome_tone),
            withTone(outcome.above_industry, outcome.above_industry_tone),
          ],
        })),
      }
    : {
        columns: ["PLATFORM", "BASELINE", "PROJECT TARGET", "FINAL OUTCOME", "UPLIFT"],
        rows: caseStudy.project_results.data_accuracy.project_outcomes.map((outcome) => ({
          cells: [
            outcome.platform,
            withTone(outcome.baseline, outcome.baseline_tone),
            outcome.project_target,
            withTone(outcome.final_outcome, outcome.final_outcome_tone),
            withTone(outcome.uplift, outcome.uplift_tone),
          ],
        })),
      };

  const attributionTable = !attribution
    ? undefined
    : implemented
      ? {
          columns: ["PLATFORM", "HEALTH", "PROJECT TARGET", "FINAL OUTCOME", "ABOVE GOAL"],
          rows: attribution.project_outcomes.map((outcome) => ({
            cells: [
              outcome.platform,
              outcome.health ?? "",
              outcome.project_target,
              withTone(outcome.final_outcome, outcome.final_outcome_tone),
              withTone(outcome.above_goal, outcome.above_goal_tone),
            ],
          })),
        }
      : {
          columns: ["PLATFORM", "HEALTH", "BASELINE", "PROJECT TARGET", "FINAL OUTCOME", "UPLIFT"],
          rows: attribution.project_outcomes.map((outcome) => ({
            cells: [
              outcome.platform,
              outcome.health ?? "",
              withTone(outcome.baseline, outcome.baseline_tone),
              outcome.project_target,
              withTone(outcome.final_outcome, outcome.final_outcome_tone),
              withTone(outcome.uplift, outcome.uplift_tone),
            ],
          })),
        };

  return {
    name: caseStudy.client,
    slug: caseStudy.slug,
    category: categoryFromTemplate(caseStudy.categories),
    platform: caseStudy.categories[1],
    type: caseStudy.type,
    logo: normalizeLogoPath(caseStudy.logo_file),
    website: normalizeWebsite(caseStudy.website),
    metaTitle: `DataWiz - Success Stories - ${caseStudy.client}`,
    metaDescription: `How DataWiz helped ${caseStudy.client} improve tracking accuracy, attribution, and marketing data resilience.`,
    featuredKpis,
    projectStats: [],
    intro: caseStudy.project_overview.meet_the_client,
    challenges: overview.challenges,
    objectives: implemented ? overview.project_goals : overview.objectives,
    initialSetup: overview.initial_setup,
    solutions: implemented ? overview.implementation : overview.solutions,
    overviewTitles: implemented
      ? { objectives: "Project Goals", solutions: "Implementation" }
      : undefined,
    understandingMetrics: understandingMetrics
      .map(metricToContentItem)
      .filter((item): item is CaseStudyContentItem => Boolean(item)),
    additionalImprovements,
    results: [
      {
        title: "Data Accuracy",
        visual: "table",
        table: dataAccuracyTable,
        hiddenMobileColumn: 3,
        note: caseStudy.project_results.data_accuracy.industry_average_note,
        items: [
          optionalItem("Consent Note", caseStudy.project_results.data_accuracy.consent_note),
          ...caseStudy.project_results.data_accuracy.business_impact,
        ].filter((item): item is CaseStudyContentItem => Boolean(item)),
      },
      ...(attribution && attributionTable && attribution.project_outcomes.length > 0
        ? [
      {
        title: implemented ? "Marketing Attribution" : "Attribution Improvement",
        visual: "table" as const,
        reverse: true,
        table: attributionTable,
        hideFirstColumn: true,
        // After hiding PLATFORM: hide FINAL OUTCOME (improved) / PROJECT TARGET (implemented) on mobile.
        hiddenMobileColumn: implemented ? 2 : 4,
        items: [
          optionalItem("Consent Note", attribution.consent_note),
          ...attribution.business_impact,
        ].filter((item): item is CaseStudyContentItem => Boolean(item)),
      },
          ]
        : []),
      ...(trackingPreventionValue
        ? [
            {
              title: "Overcoming Tracking Restrictions",
              visual: "chart" as const,
              chart: {
                labels: ["Normal Users", "Use Tracking Prevention"],
                values: [100 - trackingPrevention, trackingPrevention],
                colors: ["#3b82f6", "#ef4444"],
                offsets: [0, 50],
                cutout: "55%",
              },
              note: caseStudy.project_results.overcoming_tracking_restrictions.note,
              items: [
                ...caseStudy.project_results.overcoming_tracking_restrictions.business_impact,
              ].filter((item): item is CaseStudyContentItem => Boolean(item)),
            },
          ]
        : [
            {
              title: "Overcoming Tracking Restrictions",
              items: [
                optionalItem(
                  "Tracking Accuracy",
                  "Server-side tracking bypasses current tracking restrictions, ensuring high data accuracy and attribution.",
                ),
                optionalItem(
                  "Future Resilience",
                  "As tracking prevention systems evolve, server-side tracking provides a future-proof solution.",
                ),
              ].filter((item): item is CaseStudyContentItem => Boolean(item)),
            },
          ]),
    ],
    testimonial: caseStudy.client_experience?.review_text
      ? {
          quote: caseStudy.client_experience.review_text,
          name: caseStudy.client_experience.client_name,
          title: caseStudy.client_experience.client_position,
        }
      : undefined,
  };
}

export type CaseStudyKpi = z.infer<typeof KpiSchema>;
export type CaseStudyContentItem = z.infer<typeof ContentItemSchema>;
export type CaseStudyTableData = z.infer<typeof TableSchema>;
export type CaseStudyChartData = z.infer<typeof ChartSchema>;
export type CaseStudyResultSection = z.infer<typeof ResultSectionSchema>;
export type CaseStudy = z.infer<typeof CaseStudySchema> & {
  content: string;
  sourcePath: string;
};

export type CaseStudyListItem = Pick<
  CaseStudy,
  | "name"
  | "slug"
  | "category"
  | "logo"
  | "website"
  | "metaTitle"
  | "metaDescription"
  | "featuredKpis"
  | "intro"
  | "platform"
  | "type"
>;

// Tag shown on the case study list. Placeholder wording: the client will pick the final labels.
export const CASE_STUDY_TYPE_LABELS: Record<CaseStudy["type"], string> = {
  improved: "Optimized Setup",
  implemented: "Built From Scratch",
};

async function getMarkdownFiles(directory: string): Promise<string[]> {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return getMarkdownFiles(fullPath);
      }

      if (entry.isFile() && entry.name.endsWith(".md")) {
        return [fullPath];
      }

      return [];
    }),
  );

  return files.flat();
}

async function readCaseStudyFile(filePath: string): Promise<CaseStudy | null> {
  const raw = await fs.readFile(filePath, "utf8");
  const { content, data } = matter(raw);
  const templateParsed = TemplateCaseStudySchema.safeParse(data);
  const looksLikeTemplateCaseStudy =
    "client" in data || "logo_file" in data || "project_overview" in data || "project_results" in data;

  if (!templateParsed.success && looksLikeTemplateCaseStudy) {
    throw new Error(
      `Invalid template case study frontmatter in ${filePath}: ${templateParsed.error.message}`,
    );
  }

  const parsed = templateParsed.success
    ? CaseStudySchema.safeParse(normalizeTemplateCaseStudy(templateParsed.data))
    : CaseStudySchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      `Invalid case study frontmatter in ${filePath}: ${parsed.error.message}`,
    );
  }

  return {
    ...parsed.data,
    content,
    sourcePath: filePath,
  };
}

async function getMarkdownCaseStudies(): Promise<CaseStudy[]> {
  const files = await getMarkdownFiles(contentDirectory);
  const caseStudies = await Promise.all(files.map(readCaseStudyFile));

  return caseStudies
    .filter((caseStudy): caseStudy is CaseStudy => Boolean(caseStudy))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAllCaseStudies(): Promise<CaseStudyListItem[]> {
  const caseStudies = await getMarkdownCaseStudies();

  return caseStudies.map((caseStudy) => ({
    name: caseStudy.name,
    slug: caseStudy.slug,
    category: caseStudy.category,
    logo: caseStudy.logo,
    website: caseStudy.website,
    metaTitle: caseStudy.metaTitle,
    metaDescription: caseStudy.metaDescription,
    featuredKpis: caseStudy.featuredKpis,
    intro: caseStudy.intro,
    platform: caseStudy.platform,
    type: caseStudy.type,
  }));
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
  const caseStudies = await getMarkdownCaseStudies();

  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export async function getCaseStudyListByCategory(
  category: string,
): Promise<CaseStudyListItem[]> {
  const caseStudies = await getAllCaseStudies();

  return caseStudies.filter((caseStudy) => caseStudy.category === category);
}

export async function generateCaseStudyStaticParams(): Promise<Array<{ slug: string }>> {
  const caseStudies = await getAllCaseStudies();

  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}
