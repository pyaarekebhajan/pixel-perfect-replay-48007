import { createFileRoute } from "@tanstack/react-router";

import { AdmissionsForm } from "@/components/britti/admissions-form";
import { campuses, schoolClasses, site, type CampusId, type SchoolClassId } from "@/content/site";

type AdmissionsSearch = {
  campusId?: CampusId;
  classId?: SchoolClassId;
};

function validateAdmissionsSearch(search: Record<string, unknown>): AdmissionsSearch {
  const parsed: AdmissionsSearch = {};
  const requestedCampus = search["campusId"];
  const requestedClass = search["classId"];

  if (campuses.some((campus) => campus.id === requestedCampus)) {
    parsed.campusId = requestedCampus as CampusId;
  }
  if (schoolClasses.some((schoolClass) => schoolClass.id === requestedClass)) {
    parsed.classId = requestedClass as SchoolClassId;
  }

  return parsed;
}

export const Route = createFileRoute("/admissions")({
  validateSearch: validateAdmissionsSearch,
  head: () => ({
    meta: [
      { title: "Admissions | Britti School of Excellence, Bhilwara" },
      {
        name: "description",
        content:
          "Enquire about admissions at Britti School of Excellence or Britti Bloom in Bhilwara. Choose a campus and class, then arrange a visit.",
      },
      { property: "og:title", content: "Admissions | Britti School of Excellence, Bhilwara" },
      {
        property: "og:description",
        content:
          "Enquire about admissions at Britti School of Excellence or Britti Bloom in Bhilwara. Choose a campus and class, then arrange a visit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  const search = Route.useSearch();

  return (
    <main className="admissions-page">
      <section className="admissions-intro" aria-labelledby="admissions-heading">
        <div className="site-container admissions-intro-grid">
          <div className="admissions-intro-copy">
            <h1 id="admissions-heading">{site.admissions.title}</h1>
            <p>{site.admissions.introduction}</p>
          </div>
        </div>
      </section>

      <section className="admissions-steps-section" aria-labelledby="admissions-steps-heading">
        <div className="site-container">
          <h2 className="admissions-steps-heading" id="admissions-steps-heading">
            {site.admissions.stepsHeading}
          </h2>
          <ol className="admissions-steps">
            {site.admissions.steps.map((step) => (
              <li className="admissions-step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="admissions-form-section" aria-labelledby="admissions-form-heading">
        <div className="site-container admissions-form-layout">
          <div className="admissions-form-intro">
            <h2 className="section-heading" id="admissions-form-heading">
              {site.admissions.form.heading}
            </h2>
            <p>{site.admissions.form.description}</p>
          </div>
          <AdmissionsForm initialCampusId={search.campusId} initialClassId={search.classId} />
        </div>
      </section>
    </main>
  );
}