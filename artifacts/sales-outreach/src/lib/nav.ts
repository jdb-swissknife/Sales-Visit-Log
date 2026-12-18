export interface NavItem {
  href: string;
  label: string;
  /** Shown in the phone bottom bar. Desktop shows every item. */
  mobile: boolean;
}

export const APP_NAV: readonly NavItem[] = [
  { href: "/", label: "Map", mobile: true },
  { href: "/dashboard", label: "Overview", mobile: false },
  { href: "/businesses", label: "Directory", mobile: true },
  { href: "/visits", label: "Field Notes", mobile: true },
  { href: "/routes", label: "Routes", mobile: true },
  { href: "/script", label: "Script", mobile: true },
  { href: "/training", label: "Training", mobile: true },
  { href: "/coldcall", label: "Cold Call", mobile: false },
];

export const MOBILE_NAV = APP_NAV.filter((item) => item.mobile);
