import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [
    index("routes/home.tsx"),
    route("assignments/:slug", "routes/assignment.tsx"),
    route("summary", "routes/summary.tsx"),
  ]),
] satisfies RouteConfig;
