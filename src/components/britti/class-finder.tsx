import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { classOfferings, schoolClasses, site } from "@/content/site";

export function ClassFinder() {
  const [selectedId, setSelectedId] = useState(schoolClasses[0]?.id ?? "playgroup");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedClass = schoolClasses.find((item) => item.id === selectedId);

  if (!selectedClass) return null;

  const offerings = classOfferings(selectedClass.id);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % schoolClasses.length;
    else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + schoolClasses.length) % schoolClasses.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = schoolClasses.length - 1;
    else return;

    event.preventDefault();
    const nextClass = schoolClasses[nextIndex];
    if (!nextClass) return;

    setSelectedId(nextClass.id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section className="page-section class-finder-section" aria-labelledby="class-finder-heading">
      <div className="site-container">
        <div className="class-finder-intro">
          <h2 className="section-heading" id="class-finder-heading">
            {site.home.classFinder.heading}
          </h2>
          <p className="section-introduction">{site.home.classFinder.description}</p>
        </div>

        <div className="class-tabs" role="tablist" aria-label={site.home.classFinder.tabsLabel}>
          {schoolClasses.map((schoolClass, index) => (
            <Button
              key={schoolClass.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              aria-selected={selectedClass.id === schoolClass.id}
              aria-controls="selected-class-panel"
              id={`class-tab-${schoolClass.id}`}
              tabIndex={selectedClass.id === schoolClass.id ? 0 : -1}
              className="class-tab"
              variant="ghost"
              onClick={() => setSelectedId(schoolClass.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {schoolClass.label}
            </Button>
          ))}
        </div>

        <div
          className="class-offerings-panel"
          id="selected-class-panel"
          role="tabpanel"
          aria-labelledby={`class-tab-${selectedClass.id}`}
          tabIndex={0}
        >
          <div className="class-offerings-heading">
            <p className="class-selected-label">{site.home.classFinder.campusLabel}</p>
            <h3>{selectedClass.label}</h3>
          </div>
          <div className="class-offerings-list">
            {offerings.map((offer) => (
              <article className="class-offering" key={offer.campusId}>
                <h4>{offer.campusName}</h4>
                <p>
                  {site.home.classFinder.capacityTemplate.replace("{count}", String(offer.classSize))}
                </p>
                {offer.teacherCount !== null ? (
                  <p>
                    {site.home.classFinder.teachersTemplate.replace(
                      "{count}",
                      String(offer.teacherCount),
                    )}
                  </p>
                ) : null}
                <Button asChild variant="link" className="class-enquire-link">
                  <Link
                    to="/admissions"
                    search={{ campusId: offer.campusId, classId: selectedClass.id }}
                  >
                    {site.home.classFinder.enquireLabel}
                  </Link>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}