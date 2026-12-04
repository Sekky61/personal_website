import { Catchphrase } from "../../../components/Catchphrase";
import { cn } from "../../../lib/utils";

export function ProfileIntroCard({ stacked = false }: { stacked?: boolean }) {
  const Heading = stacked ? "div" : "h1";
  return (
    <div
      className={cn(
        "home-hero-intro primary-container",
        stacked && "about-stack-intro",
      )}
      aria-hidden={stacked || undefined}
      style={{ viewTransitionName: "profile-intro" }}
    >
      <Heading
        id={stacked ? undefined : "home-greeting"}
        className="profile-greeting"
      >
        Hi, I&apos;m <span className="home-hero-name">Michal.</span>
      </Heading>
      {!stacked && <Catchphrase />}
    </div>
  );
}
