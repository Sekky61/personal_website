import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { GithubMark } from "../../../components/GithubMark";
import { LinkedinMark } from "../../../components/LinkedinMark";
import { APP_DATA } from "../../../lib/metadata/app-data";
import { ProfileIntroCard } from "../../profile/components/ProfileIntroCard";
import { ProfilePortraitCard } from "../../profile/components/ProfilePortraitCard";
import { Toolbox } from "./Toolbox";

export function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-stack">
        <Link
          to="/"
          className="about-stack-return"
          aria-label="Zpět na hlavní stránku"
        >
          <ProfileIntroCard stacked />
          <ProfilePortraitCard stacked />
        </Link>
        <header className="about-intro">
          <div>
            <h1 className="about-title">Very much a computer person.</h1>
            <p className="about-lead">
              I build web apps and care about how they're put together.
            </p>
            <p className="about-description">
              My first website was a fourth-grade project. These days, I work
              with Angular at EOS and spend my own time exploring other
              languages and systems programming.
            </p>
            <div className="about-links">
              <a
                href={APP_DATA.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <LinkedinMark size={18} />
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="about-external-arrow"
                  aria-hidden="true"
                  size={14}
                />
              </a>
              <a
                href={APP_DATA.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                <GithubMark size={18} />
                <span>GitHub</span>
                <ArrowUpRight
                  className="about-external-arrow"
                  aria-hidden="true"
                  size={14}
                />
              </a>
            </div>
          </div>
          <div className="about-portrait">
            <img
              src="/img/myFace.webp"
              alt="Michal Majer"
              width={240}
              height={280}
            />
          </div>
        </header>
      </div>

      <div className="about-details">
        <Toolbox />

        <div className="about-side">
          <section aria-labelledby="education">
            <h2 id="education" className="about-section-title">
              Education
            </h2>
            <p>
              I graduated from FIT at Brno University of Technology in 2024 with
              a master's degree in cybersecurity.
            </p>
          </section>
          <section className="about-offline" aria-labelledby="offline">
            <h2 id="offline" className="about-section-title">
              Away from the keyboard
            </h2>
            <p>
              I read sci-fi, play the occasional videogame, and lift weights.
              Lately, I've been getting into bouldering.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
