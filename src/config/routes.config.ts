export type RouteConfig = {
  path: string;
  label: string;
  icon?: string;
  permission?: string;
  showInMenu?: boolean;
  module?: string;
};

export const routesConfig: RouteConfig[] = [
  {
    path: "/",
    label: "Home",
    icon: "home",
    showInMenu: true,
    module: "home",
  },
  // New routes will be appended here by the generator
];
