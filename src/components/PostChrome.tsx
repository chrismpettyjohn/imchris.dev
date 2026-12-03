import { Show } from 'solid-js';
import { formatDate } from '../lib/posts';
import { Button, Lede, Meta } from 'my-design-kit';

export function PostHeader(props: { title: string; description: string; date: Date }) {
  return (
    <header class="dk-hero post-hero">
      <a class="back-top" href="/">
        ← Back
      </a>
      <Meta as="time" datetime={props.date.toISOString()}>
        {formatDate(props.date)}
      </Meta>
      <h1>{props.title}</h1>
      <Lede>{props.description}</Lede>
    </header>
  );
}

export function PostFooter(props: { linkedin?: string }) {
  return (
    <div class="back">
      <a href="/">← Back</a>
      <Show when={props.linkedin}>
        <Button variant="secondary" size="lg" href={props.linkedin} rel="noopener">
          Read on LinkedIn
        </Button>
      </Show>
    </div>
  );
}
