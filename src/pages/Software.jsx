import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import ProgressiveImage from "../components/ui/ProgressiveImage";

export default function Software() {
  return (
    <section className="wrap page software">
      <p className="kicker">Software</p>
      <h1>
        LGJ Propulsion Analysis<span>.</span>
      </h1>
      <div className="software-profile">
        <div>
          <p className="software-meta">
            LPA <span>/</span> Windows <span>/</span> Beta
          </p>
          <p className="lead">
            I built LPA to bring preliminary liquid rocket propulsion analysis into one Windows
            desktop application.
          </p>
          <p className="lead">
            The workspace organizes project inputs, performance estimates and thermal analysis
            results in a single view.
          </p>
          <a
            className="primary"
            href="https://github.com/giju0508/LPA"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub /> View on GitHub <FiArrowUpRight />
          </a>
          <a
            className="software-releases"
            href="https://github.com/giju0508/LPA/releases"
            target="_blank"
            rel="noreferrer"
          >
            Releases <FiArrowUpRight />
          </a>
        </div>
        <figure>
          <ProgressiveImage
            src="/images/software/lpa.png"
            alt="LPA desktop interface with project navigation and the Engine Definition workspace"
            sizes="(max-width: 900px) 90vw, 51vw"
            priority
          />
          <figcaption>LPA · Windows desktop interface</figcaption>
        </figure>
      </div>
    </section>
  );
}
