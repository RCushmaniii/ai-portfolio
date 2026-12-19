/** Every piece of interface text on the site. English only since 2026-12-18. */
export const dict = {
  // Nav
  nav_home: "Home",
  nav_portfolio: "Portfolio",
  nav_featured: "Featured",

  // Homepage
  home_title: "CUSHLABS.AI",
  home_subtitle: "AI That Works While You Sleep",
  home_description:
    "We build AI automations that eliminate busywork, speed up response times, and scale your operations — so you can focus on growing your business. Real solutions, already in production.",
  home_cta: "See What We Build",

  // Featured Work
  featured_title: "Featured Work",
  featured_subtitle: "AI automations running in production right now",
  featured_view_project: "View Project",
  featured_view_all: "View all projects",

  // Featured Page
  featured_page_title: "Featured Projects",
  featured_page_subtitle:
    "Our best work — production AI automations delivering real results",
  featured_card_problem: "Problem",
  featured_card_solution: "Solution",
  featured_card_outcomes: "Key Outcomes",
  featured_card_learn_more: "Learn More",

  // Mobile Menu
  mobile_menu_title: "Menu",
  mobile_menu_navigation: "Navigation",
  mobile_menu_settings: "Settings",
  mobile_menu_theme: "Theme",

  // Portfolio Grid
  portfolio_title: "Portfolio",
  portfolio_subtitle:
    "AI-powered solutions and automation projects — {count} projects and counting",
  portfolio_search_placeholder: "Search by name, tech stack, or tag...",
  portfolio_showing: "Showing {filtered} of {total} projects",
  portfolio_no_results_search: 'No projects found matching "{query}".',
  portfolio_no_results_category: "No projects found in this category.",
  portfolio_clear_filters: "Clear filters",
  portfolio_of: "of",
  portfolio_projects: "projects",

  // Categories
  cat_all: "All",
  cat_featured: "Featured",
  cat_ai_automation: "AI Automation",
  cat_developer_tools: "Dev Tools",
  cat_templates: "Templates",
  cat_tools: "Tools",
  cat_client_work: "Client Work",
  cat_games: "Games",
  cat_marketing: "Marketing",
  cat_creative: "Creative",

  // Sort
  sort_priority: "Priority",
  sort_recent: "Most Recent",
  sort_popular: "Most Popular",
  sort_by: "Sort by",

  // Card
  card_view_project: "View Project",
  card_featured: "Featured",

  // Detail Page
  detail_demo_video: "Demo Video",
  detail_good_for: "Good For",
  detail_not_for: "Not Ideal For",
  detail_what_you_get: "What You Get",
  detail_problem: "The Problem",
  detail_solution: "The Solution",
  detail_key_features: "Key Features",
  detail_results: "Results",
  detail_cta_title: "Ready to discuss a similar solution?",
  detail_cta_subtitle:
    "Let's explore how AI automation can help your business.",
  detail_cta_button: "Schedule a Consultation",

  // Sidebar
  sidebar_try_demo: "Try Demo",
  sidebar_view_live: "View Live",
  sidebar_category: "Category",
  sidebar_status: "Status",
  sidebar_stars: "Stars",
  sidebar_forks: "Forks",
  sidebar_language: "Language",
  sidebar_completed: "Completed",

  // Aside
  aside_tech_stack: "Tech Stack",
  aside_topics: "Topics",
  aside_tags: "Tags",

  // Breadcrumb
  breadcrumb_home: "Home",
  breadcrumb_portfolio: "Portfolio",

  // Footer
  footer_copyright: "© {year} CUSHLABS AI Services. All rights reserved.",

  // Metadata
  meta_title: "CUSHLABS - AI Consulting & Automation",
  meta_description: "AI automation solutions for SMBs in Mexico and LATAM",
  meta_portfolio_description:
    "AI automation projects and solutions by CUSHLABS",
  meta_not_found: "Project Not Found",

  // Error Pages
  error_title: "Something Went Wrong",
  error_description:
    "An unexpected error occurred. This is likely a temporary issue.",
  error_try_again: "Try Again",
  error_go_home: "Go Home",
  error_back_portfolio: "Back to Portfolio",

  // Not Found
  not_found_title: "Page Not Found",
  not_found_description:
    "The page you're looking for doesn't exist or has been moved.",
  not_found_project_title: "Project Not Found",
  not_found_project_description:
    "The project you're looking for doesn't exist.",
} as const;

/** Replace {key} placeholders in a template string */
export function interpolate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}
