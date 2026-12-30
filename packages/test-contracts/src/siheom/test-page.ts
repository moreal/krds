export function keepTestPageLoaded(): () => void {
  const stopLink = (event: Event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (link && !link.getAttribute('href')?.startsWith('#')) event.preventDefault();
  };
  const stopForm = (event: Event) => event.preventDefault();
  window.addEventListener('click', stopLink);
  window.addEventListener('submit', stopForm);
  return () => {
    window.removeEventListener('click', stopLink);
    window.removeEventListener('submit', stopForm);
  };
}
