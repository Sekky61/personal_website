import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { APP_DATA } from "../lib/metadata/app-data";
import { captureProfileCardSizes } from "../modules/view-transitions/helpers/capture-profile-card-sizes";
import { GithubMark } from "./GithubMark";
import HeaderLogo from "./HeaderLogo";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  {
    to: "/about",
    label: "About me",
  },
  {
    to: "/blog",
    label: "Blog",
  },
  {
    to: "/portfolio",
    label: "Portfolio",
  },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const navId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(
    () =>
      router.subscribe("onRendered", ({ pathChanged }) => {
        if (pathChanged) setOpen(false);
      }),
    [router],
  );

  useEffect(() => {
    if (!open) return;

    const header = headerRef.current;
    if (!header) return;

    function dismissOnEscape(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        !toggleRef.current?.getClientRects().length
      ) {
        return;
      }

      event.preventDefault();
      toggleRef.current.focus();
      setOpen(false);
    }

    function dismissOnFocusLeave(event: FocusEvent) {
      if (
        event.relatedTarget instanceof Node &&
        !headerRef.current?.contains(event.relatedTarget)
      ) {
        setOpen(false);
      }
    }

    header.addEventListener("keydown", dismissOnEscape);
    header.addEventListener("focusout", dismissOnFocusLeave);
    return () => {
      header.removeEventListener("keydown", dismissOnEscape);
      header.removeEventListener("focusout", dismissOnFocusLeave);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 surface border-b border-surface-variant/70 backdrop-blur-sm"
    >
      <div className="small-container flex h-[56px] items-center justify-between gap-3 px-4">
        <HeaderLogo />

        <div className="flex h-full items-center">
          <nav aria-label="Main" className="hidden h-full md:block">
            <ul className="flex h-full items-center">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClickCapture={
                      link.to === "/about" ? captureProfileCardSizes : undefined
                    }
                    viewTransition={
                      link.to === "/about"
                        ? {
                            types: [
                              pathname === "/"
                                ? "profile-open"
                                : "profile-enter",
                            ],
                          }
                        : false
                    }
                    className="label-medium shape-full mx-2 flex h-full items-center px-3 py-1.5 no-underline transition-colors hover:bg-primary-container hover:text-on-primary-container"
                    activeProps={{
                      className:
                        "label-medium shape-full mx-2 flex h-full items-center px-3 py-1.5 no-underline primary-container",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            className="ml-2 hidden h-[48px] w-[48px] items-center justify-center rounded-full hover:bg-secondary-90 md:flex dark:hover:bg-secondary-20"
            target="_blank"
            href={APP_DATA.githubUrl}
            rel="noreferrer noopener"
            aria-label="Personal GitHub page"
            title="Personal GitHub page"
          >
            <GithubMark size={20} />
          </a>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className="ml-1 flex h-[48px] w-[48px] items-center justify-center rounded-full hover:bg-secondary-90 md:hidden dark:hover:bg-secondary-20"
            aria-label="Main navigation"
            aria-expanded={open}
            aria-controls={navId}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id={navId}
        hidden={!open}
        className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-surface-variant/70 px-4 py-4 md:hidden"
      >
        <div className="small-container surface-container-low elevation-1 shape-medium p-4">
          <nav aria-label="Main">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClickCapture={
                      link.to === "/about" ? captureProfileCardSizes : undefined
                    }
                    viewTransition={
                      link.to === "/about"
                        ? {
                            types: [
                              pathname === "/"
                                ? "profile-open"
                                : "profile-enter",
                            ],
                          }
                        : false
                    }
                    className="label-large block rounded-xl px-4 py-3 no-underline hover:bg-primary-container hover:text-on-primary-container"
                    activeProps={{
                      className:
                        "label-large block rounded-xl px-4 py-3 no-underline primary-container",
                    }}
                    onClick={(event) => {
                      if (
                        event.defaultPrevented ||
                        event.metaKey ||
                        event.ctrlKey ||
                        event.altKey ||
                        event.shiftKey
                      )
                        return;

                      setOpen(false);
                      toggleRef.current?.focus();
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={APP_DATA.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label-large flex items-center gap-3 rounded-xl px-4 py-3 no-underline hover:bg-primary-container hover:text-on-primary-container"
                >
                  <GithubMark size={18} />
                  GitHub
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
