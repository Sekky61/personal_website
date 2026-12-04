import { Link } from "@tanstack/react-router";
import { useId } from "react";
import type { ArticlePreview } from "../lib/content";
import { formatDate } from "../lib/content";
import { cn } from "../lib/utils";
import { postPanelViewTransitionName } from "../modules/view-transitions/helpers/post-panel-view-transition-name";
import { postTitleImageViewTransitionName } from "../modules/view-transitions/helpers/post-title-image-view-transition-name";
import { postTitleViewTransitionName } from "../modules/view-transitions/helpers/post-title-view-transition-name";
import { sharedElementStyle } from "../modules/view-transitions/helpers/shared-element-style";
import { ElevatedCard } from "./Card";
import { Pills } from "./Pill";
import { ProgressiveImage } from "./ProgressiveImage";

export function ArticlePreviewCard({
  post,
  heading: Heading = "h2",
  featured = false,
}: {
  post: ArticlePreview;
  heading?: "h2" | "h3";
  featured?: boolean;
}) {
  const titleId = useId();
  const latestId = useId();
  const draftId = useId();
  const Panel = featured ? ElevatedCard : "div";

  return (
    <Link
      to="/post/$slug"
      params={{ slug: post.slug }}
      className={cn("article-preview", featured && "blog-featured")}
      data-primary-card={featured ? "" : undefined}
      aria-labelledby={`${titleId}${featured ? ` ${latestId}` : ""}${!post.published ? ` ${draftId}` : ""}`}
      data-article-preview=""
    >
      <Panel
        className={cn(
          "article-preview-layout",
          !post.titleImage && "article-preview-without-image",
          !post.titleImage && "article-transition-panel",
        )}
        {...(post.titleImage
          ? {}
          : {
              style: sharedElementStyle(postPanelViewTransitionName(post.slug)),
            })}
      >
        {post.titleImage ? (
          <div className="article-preview-media">
            <span
              aria-hidden="true"
              className="article-transition-panel absolute inset-0 bg-surface-container-high [border-radius:inherit]"
              style={sharedElementStyle(postPanelViewTransitionName(post.slug))}
            />
            <div
              className="article-transition-image absolute inset-0 overflow-hidden [border-radius:inherit]"
              style={sharedElementStyle(
                postTitleImageViewTransitionName(post.slug),
              )}
            >
              {post.titleImagePlaceholder ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${post.titleImagePlaceholder}")`,
                  }}
                />
              ) : null}
              <ProgressiveImage
                src={post.titleImage}
                {...(post.titleImagePlaceholder
                  ? { placeholder: post.titleImagePlaceholder }
                  : {})}
                className="h-full w-full object-cover object-center"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        ) : null}

        <div className="article-preview-copy">
          {featured && (
            <div className="article-preview-badges">
              <span id={latestId} className="article-preview-latest">
                Latest
              </span>
            </div>
          )}

          <Heading
            id={titleId}
            className="article-transition-title article-preview-title"
            style={sharedElementStyle(postTitleViewTransitionName(post.slug))}
          >
            {post.title}
          </Heading>

          {post.summary ? (
            <p className="article-preview-summary">{post.summary}</p>
          ) : null}

          {post.tags && post.tags.length > 0 ? (
            <div className="article-preview-tags">
              <Pills
                texts={post.tags.slice(0, 3)}
                variant={featured ? "contrast" : "default"}
              />
            </div>
          ) : null}

          <div className="article-preview-meta">
            <time dateTime={post.releaseDate}>
              {formatDate(post.releaseDate)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime}</span>
            {!post.published && (
              <span id={draftId} className="article-preview-draft">
                Draft
              </span>
            )}
          </div>
        </div>
      </Panel>
    </Link>
  );
}
