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
import { Pill, Pills } from "./Pill";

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
  const badgeId = useId();

  return (
    <Link
      to="/post/$slug"
      params={{ slug: post.slug }}
      className={cn("block no-underline", featured && "blog-featured")}
      data-primary-card={featured ? "" : undefined}
      aria-labelledby={
        !post.published || featured ? `${titleId} ${badgeId}` : titleId
      }
      data-article-preview=""
    >
      <ElevatedCard
        className="article-transition-panel group flex flex-col md:min-h-48 md:flex-row"
        {...(post.titleImage
          ? {}
          : {
              style: sharedElementStyle(postPanelViewTransitionName(post.slug)),
            })}
      >
        {post.titleImage ? (
          <div className="article-preview-media surface-container-high relative h-30 w-full shrink-0 overflow-hidden rounded-t-medium md:h-auto md:w-[200px] md:rounded-l-medium md:rounded-r-none">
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
              <img
                src={post.titleImage}
                className="h-full w-full object-cover object-center"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        ) : null}

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <Heading
              id={titleId}
              className="article-transition-title m-0 text-3xl group-hover:underline decoration-primary-40"
              style={sharedElementStyle(postTitleViewTransitionName(post.slug))}
            >
              {post.title}
            </Heading>
            {(!post.published || featured) && (
              <span id={badgeId} className="flex shrink-0 flex-wrap gap-1">
                {featured && <Pill variant="contrast">Latest</Pill>}
                {!post.published && <Pill>Draft</Pill>}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-4 pb-1 text-md font-semibold">
            <time dateTime={post.releaseDate}>
              {formatDate(post.releaseDate)}
            </time>
            <span>{post.readingTime}</span>
          </div>

          <p className="two-line-text-ellipsis m-0 min-h-10 text-sm">
            {post.summary}
          </p>

          {post.tags && post.tags.length > 0 ? (
            <Pills
              texts={post.tags.slice(0, 3)}
              variant={featured ? "contrast" : "default"}
            />
          ) : null}
        </div>
      </ElevatedCard>
    </Link>
  );
}
