import { ReactMark } from "../../../components/ReactMark";

export function Toolbox() {
  return (
    <section className="about-toolbox" aria-labelledby="toolbox">
      <h2 id="toolbox" className="about-section-title">
        What my tools taught me.
      </h2>
      <ul className="about-lessons" aria-label="Lessons from my tools">
        <li>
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
          <div className="about-lesson-caption">
            <p>Composition changed how I break a problem down.</p>
          </div>
        </li>
        <li>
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
          <div className="about-lesson-caption">
            <p>
              Shared conventions make a growing codebase easier to navigate.
            </p>
          </div>
        </li>
        <li>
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
          <div className="about-lesson-caption">
            <p>Proper enums and type system are a must-have</p>
          </div>
        </li>
      </ul>
      <div className="about-toolbox-foot">
        <p>
          Also in my toolbox: <strong>Zig</strong>, <strong>TypeScript</strong>,
          T3 Code, Java, C, C++, and Python.
        </p>
        <p>My everyday environment: Neovim · Nix · Hyprland</p>
      </div>
    </section>
  );
}
