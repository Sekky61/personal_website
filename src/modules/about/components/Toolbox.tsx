import { Pill } from "../../../components/Pill";
import { ReactMark } from "../../../components/ReactMark";
import { technologyIcons } from "../../portfolio/technology-icons";
import { technologyUrls } from "../constants/technology-urls";

export function Toolbox() {
  return (
    <section className="about-toolbox" aria-labelledby="toolbox">
      <h2 id="toolbox" className="about-section-title">
        What my tools taught me.
      </h2>
      <ul className="about-lessons" aria-label="Lessons from my tools">
        <li>
          <a className="about-lesson-link" href={technologyUrls.React}>
            <div className="about-lesson-surface about-lesson-react">
              <div className="about-lesson-brand">
                <p className="about-lesson-origin">
                  <strong className="text-trim">React</strong>{" "}
                  <em className="text-trim">taught me to</em>
                </p>
                <div className="about-lesson-logo" aria-hidden="true">
                  <ReactMark />
                </div>
              </div>
              <h3>
                Think in <br />
                <em>pieces.</em>
              </h3>
            </div>
          </a>
          <div className="about-lesson-caption">
            <p>Composition changed how I break a problem down.</p>
          </div>
        </li>
        <li>
          <a className="about-lesson-link" href={technologyUrls.Angular}>
            <div className="about-lesson-surface about-lesson-angular">
              <div className="about-lesson-brand">
                <p className="about-lesson-origin">
                  <strong className="text-trim">Angular</strong>{" "}
                  <em className="text-trim">taught me to</em>
                </p>
                <span
                  className="about-lesson-logo about-angular-logo"
                  aria-hidden="true"
                />
              </div>
              <h3>
                Declare <br />
                the needs.
              </h3>
            </div>
          </a>
          <div className="about-lesson-caption">
            <p>
              Shared conventions make a growing codebase easier to navigate.
            </p>
          </div>
        </li>
        <li>
          <a className="about-lesson-link" href={technologyUrls.Rust}>
            <div className="about-lesson-surface about-lesson-rust">
              <div className="about-lesson-brand">
                <p className="about-lesson-origin">
                  <strong className="text-trim">Rust</strong>{" "}
                  <em className="text-trim">taught me to</em>
                </p>
                <span
                  className="about-lesson-logo about-rust-logo"
                  aria-hidden="true"
                />
              </div>
              <h3>
                Design <br />
                mistakes out.
              </h3>
            </div>
          </a>
          <div className="about-lesson-caption">
            <p>Proper enums and type system are a must-have</p>
          </div>
        </li>
      </ul>
      <div className="about-toolbox-foot">
        <div className="about-toolbox-extra">
          <h3 className="text-trim">Also in my toolbox</h3>
          <ul aria-label="Other tools">
            {["Zig", "TypeScript", "Python", "Java", "C++", "C"].map((name) => (
              <li key={name}>
                <a className="about-tool-link" href={technologyUrls[name]}>
                  <Pill leadingIcon={technologyIcons[name]}>
                    <strong>{name}</strong>
                  </Pill>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="about-toolbox-extra about-toolbox-environment">
          <h3 className="text-trim">Everyday environment</h3>
          <ul aria-label="Everyday environment">
            {["Nix", "T3 Code", "Neovim"].map((name) => (
              <li key={name}>
                <a className="about-tool-link" href={technologyUrls[name]}>
                  <Pill leadingIcon={technologyIcons[name]}>{name}</Pill>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
