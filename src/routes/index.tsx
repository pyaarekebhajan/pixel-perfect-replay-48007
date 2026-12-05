import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ClassFinder } from "@/components/britti/class-finder";
import { SchoolImage } from "@/components/britti/school-image";
import { campuses, site } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Britti School of Excellence | Bhilwara" },
      {
        name: "description",
        content:
          "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses. Explore learning spaces, classes and admissions.",
      },
      { property: "og:title", content: "Britti School of Excellence | Bhilwara" },
      {
        property: "og:description",
        content:
          "A school in Bhilwara for children from Playgroup to Grade 8, on two campuses. Explore learning spaces, classes and admissions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const home = site.home;

  return (
    <main>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="site-container hero-grid hero-arrive">
          <div className="hero-copy">
            <h1 id="home-title">{home.hero.heading}</h1>
            <p>{home.hero.introduction}</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="hero-primary">
                <Link to="/admissions">{home.hero.enquireLabel}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="hero-secondary">
                <Link to="/admissions">{home.hero.visitLabel}</Link>
              </Button>
            </div>
          </div>
          <figure className="hero-photo-frame">
            <SchoolImage image={home.hero.image} priority />
          </figure>
        </div>
      </section>

      <section className="page-section introduction-section" id="our-school">
        <div className="site-container introduction-grid">
          <figure className="introduction-photo-frame">
            <SchoolImage image={home.introduction.image} />
          </figure>
          <div className="introduction-copy">
            <h2 className="section-heading">{home.introduction.heading}</h2>
            <p className="section-introduction">{home.introduction.body}</p>
          </div>
        </div>
      </section>

      <ClassFinder />

      <section className="page-section learning-section" id="learning">
        <div className="site-container">
          <h2 className="section-heading learning-heading">{home.learningSpaces.heading}</h2>
          <div className="learning-grid">
            {home.learningSpaces.items.map((item, index) => (
              <figure className={`learning-item learning-item-${index + 1}`} key={item.title}>
                <div className="learning-photo-frame">
                  <SchoolImage image={item.image} />
                </div>
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section activities-section">
        <div className="site-container activities-grid">
          <div className="activities-copy">
            <h2 className="section-heading">{home.activities.heading}</h2>
            <ul className="activity-list">
              {home.activities.list.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          </div>
          <div className="activity-photo-grid">
            {home.activities.photos.map((item, index) => (
              <figure className={`activity-photo-frame activity-photo-${index + 1}`} key={item.image.src}>
                <SchoolImage image={item.image} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section campuses-section" id="campuses">
        <div className="site-container">
          <h2 className="section-heading campuses-heading">{home.campuses.heading}</h2>
          <div className="campus-halves">
            {campuses.map((campus) => (
              <article className="campus-panel" key={campus.id}>
                <figure className="campus-photo-frame">
                  <SchoolImage image={campus.image} />
                </figure>
                <div className="campus-copy">
                  <h3>{campus.name}</h3>
                  <p className="campus-range">{campus.range}</p>
                  <address>{campus.address}</address>
                  <div className="campus-contact-links">
                    <a href={`tel:${campus.phone.replaceAll(" ", "")}`}>{campus.phone}</a>
                    <a href={`mailto:${campus.email}`}>{campus.email}</a>
                  </div>
                  <div className="campus-actions">
                    <a href={campus.mapUrl} target="_blank" rel="noreferrer">
                      {home.campuses.mapLabel}
                    </a>
                    <Button asChild size="sm" variant="outline">
                      <Link to="/admissions" search={{ campusId: campus.id }}>
                        {home.campuses.visitLabel}
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section care-section" aria-labelledby="care-heading">
        <div className="site-container care-grid">
          <h2 className="section-heading" id="care-heading">{home.care.heading}</h2>
          <ul className="care-list">
            {home.care.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section closing-section">
        <div className="site-container closing-grid">
          <figure className="closing-photo-frame">
            <SchoolImage image={home.closing.image} />
          </figure>
          <div className="closing-copy">
            <h2 className="section-heading">{home.closing.heading}</h2>
            <Button asChild size="lg" className="closing-enquire">
              <Link to="/admissions">{home.closing.enquireLabel}</Link>
            </Button>
            <div className="closing-phones">
              <p>{home.closing.phoneHeading}</p>
              {campuses.map((campus) => (
                <a key={campus.id} href={`tel:${campus.phone.replaceAll(" ", "")}`}>
                  <span>{campus.shortName}</span>
                  <span>{campus.phone}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
