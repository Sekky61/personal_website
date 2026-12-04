import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { GithubMark } from "../../../components/GithubMark";
import { LinkedinMark } from "../../../components/LinkedinMark";
import { LinkHeading } from "../../../components/post/LinkHeading";
import { APP_DATA } from "../../../lib/metadata/app-data";
import { ProfileIntroCard } from "../../profile/components/ProfileIntroCard";
import { ProfilePortraitCard } from "../../profile/components/ProfilePortraitCard";

export function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-stack">
        <Link
          to="/"
          viewTransition={{ types: ["profile-close"] }}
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
              I am a programmer who enjoys web technologies and admires
              low-level and systems programming.
            </p>
            <p className="about-description">
              I love exploring new languages and have a lot of opinions about
              the world of software—opinions I'm excited to have challenged by
              new experiences.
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
          <img
            className="about-portrait"
            src="/img/myFace.webp"
            alt="Michal Majer"
            width={240}
            height={280}
          />
        </header>
      </div>

      <div className="about-details">
        <section className="about-toolbox" aria-labelledby="toolbox">
          <LinkHeading id="toolbox" className="about-section-title">
            What's in my toolbox?
          </LinkHeading>
          <p className="about-technologies">
            <strong>Zig</strong>
            <strong>Rust</strong>
            <strong>TypeScript</strong>
            <strong>React</strong>
          </p>
          <p>
            Recently, I fell in love with Neovim, Nix, and the window manager
            Hyprland. I love automating things with scripts.
          </p>
          <p className="about-secondary">
            Also in my toolbox: Java, C, C++, and Python.
          </p>
        </section>

        <div className="about-side">
          <section aria-labelledby="education">
            <LinkHeading id="education" className="about-section-title">
              Education
            </LinkHeading>
            <p>
              I hold a master's degree from the Faculty of Information
              Technology at Brno University of Technology.
            </p>
          </section>
          <section className="about-offline" aria-labelledby="offline">
            <LinkHeading id="offline" className="about-section-title">
              Away from the keyboard
            </LinkHeading>
            <p>
              Reading sci-fi, the occasional video game, and lifting weights.
              I've also recently discovered a passion for bouldering.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
