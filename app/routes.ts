import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/lp", "routes/lp.tsx"),
  route("/loader", "routes/loader.tsx"),
] satisfies RouteConfig;
