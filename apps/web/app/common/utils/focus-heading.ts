export const focusHeading = (heading: HTMLHeadingElement | null) => {
  if (!heading) return;
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
};
