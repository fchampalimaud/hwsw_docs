/**
 * Keeps the year of the footer copyright up to date in the browser, so it does
 * not depend on when the site was last built.
 */
export function onRouteDidUpdate(): void {
  const year = document.getElementById('footer-year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
}
