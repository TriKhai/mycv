import {
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import avatar from "@assets/image.png";
import Gallery from "../components/Gallery";
import LangSwitch from "../components/LangSwitch";
import { DownloadCv, SettingsMenu } from "../components/ProjectPicker";
import RichText from "../components/RichText";
import { TranscriptButton } from "../components/Transcript";
import {
  education,
  otherProjects,
  profile,
  projects,
  showSourceLinks,
  skills,
} from "../data/cv";
import { useLang } from "../i18n/lang";

const isSourceLink = (url: string) => url.includes("github.com");
const visibleLink = (url?: string) =>
  url && (showSourceLinks || !isSourceLink(url)) ? url : undefined;
const host = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default function Home() {
  const { t, tx } = useLang();

  return (
    <div className="site">
      <a className="skip-link" href="#projects">
        {t("skip")}
      </a>

      <aside className="rail">
        <div className="rail-inner">
          <div className="rail-tools">
            <SettingsMenu />
            <LangSwitch />
          </div>

          <div className="rail-id">
            <img
              className="rail-photo"
              src={avatar}
              alt={`${t("portrait")} ${profile.name}`}
            />
            <div>
              <h1 className="rail-name">{profile.name}</h1>
              <p className="rail-title">{tx(profile.title)}</p>
            </div>
          </div>

          <ul className="rail-contact">
            <li>
              <Mail size={16} aria-hidden />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <Phone size={16} aria-hidden />
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </li>
            <li>
              <Github size={16} aria-hidden />
              <a href={profile.github} target="_blank" rel="noreferrer">
                {host(profile.github)}
              </a>
            </li>
            <li>
              <MapPin size={16} aria-hidden />
              <span>
                {tx(profile.location)}, {t("country")}
              </span>
            </li>
          </ul>

          <div className="rail-actions">
            <DownloadCv className="btn btn-primary" />
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => window.print()}
            >
              <Printer size={16} aria-hidden />
              {t("print")}
            </button>
          </div>

          <nav className="rail-nav" aria-label={t("sections")}>
            <a href="#projects">{t("projects")}</a>
            <a href="#skills">{t("skills")}</a>
            <a href="#education">{t("education")}</a>
          </nav>
        </div>
      </aside>

      <main className="content">
        <section className="intro" aria-label={t("summary")}>
          <p className="intro-lede">{tx(profile.summary)}</p>
          <dl className="facts">
            <div>
              <dt>{t("university")}</dt>
              <dd>
                {tx(education.school)}, {education.period.replace(" - ", "–")}
              </dd>
            </div>
            <div>
              <dt>GPA</dt>
              <dd>{education.gpa}</dd>
            </div>
            <div>
              <dt>TOEIC</dt>
              <dd>{education.toeic}</dd>
            </div>
          </dl>
        </section>

        <section id="projects" className="block">
          <h2 className="block-title">{t("projects")}</h2>
          <ol className="timeline">
            {projects.map((p) => {
              const source = visibleLink(p.source);
              const title = tx(p.title);
              return (
                <li key={p.id} className="project">
                  <p className="project-period">
                    {tx(p.period).replace(" - ", " – ")}
                  </p>
                  <div className="project-body">
                    <h3 className="project-title">{title}</h3>
                    <p className="project-role">{tx(p.role)}</p>
                    <p className="project-summary">{tx(p.summary)}</p>
                    <ul className="project-bullets">
                      {p.bullets.map((b, i) => (
                        <li key={i}>
                          <RichText text={tx(b)} />
                        </li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label={t("technologies")}>
                      {p.tech.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    {(source || p.demo) && (
                      <p className="project-links">
                        {source && (
                          <a href={source} target="_blank" rel="noreferrer">
                            <Github size={15} aria-hidden />
                            {t("sourceCode")}
                          </a>
                        )}
                        {p.demo && (
                          <a href={p.demo} target="_blank" rel="noreferrer">
                            <ExternalLink size={15} aria-hidden />
                            {t("liveDemo")}
                          </a>
                        )}
                      </p>
                    )}
                    <Gallery title={title} images={p.images} />
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="block" aria-labelledby="other-title">
          <h2 className="block-title" id="other-title">
            {t("smallerProjects")}
          </h2>
          <ul className="others">
            {otherProjects.map((o, i) => {
              const link = visibleLink(o.link);
              return (
                <li key={i}>
                  <h3>
                    {link ? (
                      <a href={link} target="_blank" rel="noreferrer">
                        {tx(o.title)}
                      </a>
                    ) : (
                      tx(o.title)
                    )}
                  </h3>
                  <p>{tx(o.summary)}</p>
                  <p className="others-tech">{o.tech}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="skills" className="block">
          <h2 className="block-title">{t("skills")}</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.items}>
                <dt>{tx(s.label)}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className="block">
          <h2 className="block-title">{t("education")}</h2>
          <div className="edu">
            <h3>
              {tx(education.school)}
              <span>{education.period.replace(" - ", " – ")}</span>
            </h3>
            <p>{tx(education.major)}</p>
            <ul>
              {education.details.map((d, i) => (
                <li key={i}>{tx(d)}</li>
              ))}
            </ul>
            <TranscriptButton />
          </div>
        </section>

        <footer className="foot">
          <p>
            {t("footerAsk")}{" "}
            <DownloadCv className="link-button">{t("footerLink")}</DownloadCv>
            .
          </p>
        </footer>
      </main>
    </div>
  );
}
