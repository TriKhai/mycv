import { Github, Globe, Mail, MapPin, Phone } from "lucide-react";
import { education, profile, projects, skills } from "../data/cv";
import { useLang } from "../i18n/lang";
import { usePrintSelection } from "../print/printSelection";
import RichText from "./RichText";

/**
 * Print layout that mirrors the TopCV template (mycv.pdf), in the current language.
 * Shown when printing, and on screen at ?print (used by `npm run pdf`).
 */
export default function Resume() {
  const { t, tx } = useLang();
  const { isSelected } = usePrintSelection();
  const pdfProjects = projects.filter((p) => isSelected(p.id));
  const githubLabel = profile.github.replace(/^https?:\/\//, "");

  return (
    <article className="resume">
      <header className="resume-header">
        <h1>{profile.name}</h1>
        <p className="resume-title">{tx(profile.title)}</p>
        <ul className="resume-contact">
          <li>
            <Phone size={11} strokeWidth={2.4} aria-hidden />
            {profile.phone}
          </li>
          <li>
            <Mail size={11} strokeWidth={2.4} aria-hidden />
            {profile.email}
          </li>
          <li>
            <Github size={11} strokeWidth={2.4} aria-hidden />
            <a href={profile.github}>{githubLabel}</a>
          </li>
          <li>
            <Globe size={11} strokeWidth={2.4} aria-hidden />
            <a className="resume-website" href="https://trikhai.github.io/mycv/">
              trikhai.github.io/mycv/
            </a>
          </li>
          <li>
            <MapPin size={11} strokeWidth={2.4} aria-hidden />
            {tx(profile.location)}
          </li>
        </ul>
      </header>

      <section>
        <h2>{t("pdfSummary")}</h2>
        <p>{tx(profile.summary)}</p>
      </section>

      <section>
        <h2>{t("pdfEducation")}</h2>
        <div className="resume-entry">
          <div className="resume-row">
            <h3>{tx(education.school)}</h3>
            <span>{education.period}</span>
          </div>
          <p className="resume-sub">{tx(education.major)}</p>
          <ul className="resume-bullets">
            {education.details.map((d, i) => (
              <li key={i}>{tx(d)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2>{t("pdfSkills")}</h2>
        <table className="resume-skills">
          <tbody>
            {skills.map((s) => (
              <tr key={s.items}>
                <th scope="row">{tx(s.label)}</th>
                <td>{s.items}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {pdfProjects.length > 0 && (
        <section>
          <h2>{t("pdfProjects")}</h2>
          {pdfProjects.map((p) => (
            <div className="resume-entry" key={p.id}>
              <div className="resume-row">
                <h3>{tx(p.title)}</h3>
                <span>{tx(p.period)}</span>
              </div>
              <p className="resume-role">{tx(p.role)}</p>
              <ul className="resume-bullets">
                {p.bullets.map((b, i) => (
                  <li key={i}>
                    <RichText text={tx(b)} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}
    </article>
  );
}
