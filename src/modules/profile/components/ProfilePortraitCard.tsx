import { cn } from "../../../lib/utils";
export function ProfilePortraitCard({
  stacked = false,
}: {
  stacked?: boolean;
}) {
  return (
    <div
      className={cn(
        "home-hero-portrait tertiary-container",
        stacked && "about-stack-portrait",
      )}
      aria-hidden={stacked || undefined}
      style={{ viewTransitionName: "profile-portrait" }}
    >
      <img
        src="/img/michal-eos.webp"
        width={700}
        height={700}
        alt={stacked ? "" : "Michal Majer"}
        fetchPriority={stacked ? "auto" : "high"}
      />
    </div>
  );
}
