import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "./__root";

export const Route = createFileRoute("/404")({ component: NotFoundPage });
