import { FiArrowUpRight } from "react-icons/fi";
import { experienceTimeline } from "../../content/siteContent";
import { useKorean } from "../../lib/locale";

export default function ExperienceTimeline() {
  const ko = useKorean();
  return (
    <section className="about-experience" aria-labelledby="experience-title">
      <h2 id="experience-title">{ko ? "학력 및 경력" : "Education & Experience"}</h2>
      <ol>
        {experienceTimeline(ko).reverse().map((item) => (
          <li key={item.id}>
            <p className="experience-period">{item.period}</p>
            <h3>{item.role}</h3>
            <p className="experience-company">
              {item.companyUrl ? (
                <a href={item.companyUrl} target="_blank" rel="noopener noreferrer">
                  {item.company} <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                item.company
              )}
            </p>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
