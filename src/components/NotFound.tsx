import { Button, Hero } from '@ex-operato/design-kit';

export function NotFound() {
  return (
    <Hero
      eyebrow="404"
      title="Page not found"
      lede="The page you're looking for doesn't exist or has moved."
      actions={
        <Button variant="ink" size="lg" href="/">
          Back to home
        </Button>
      }
    />
  );
}
