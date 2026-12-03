import { SITE } from '../site';
import { For, Show } from 'solid-js';
import { brands } from '../data/brands';
import { skills } from '../data/skills';
import { formatDate } from '../lib/posts';
import { experience } from '../data/experience';
import {
  Button,
  Chips,
  Hero,
  Icon,
  LogoTile,
  Marquee,
  Meta,
  PostList,
  Section,
  Spec,
  SpecGrid,
  Timeline,
  TimelineItem,
  type PostSummary,
} from 'my-design-kit';

function Posts(props: { posts: PostSummary[] }) {
  return (
    <Section
      id="posts"
      heading="Posts"
      aside={
        <input
          class="dk-search post-search"
          type="search"
          placeholder="Search posts"
          aria-label="Search posts"
          autocomplete="off"
          hidden
        />
      }
    >
      <div class="dk-post-scroll post-scroll">
        <PostList posts={props.posts} format={formatDate} />
        <p class="dk-meta post-empty" hidden>
          No posts match.
        </p>
        <div class="post-sentinel" aria-hidden="true" />
      </div>
    </Section>
  );
}

function Brands() {
  return (
    <Section class="brands">
      <Meta as="p">Trusted by teams at</Meta>
      <Marquee items={brands} label="Companies I've worked with">
        {(brand, copy) => (
          <>
            <Show when={brand.src}>
              <img
                class={brand.invertOnDark ? 'ink' : undefined}
                src={brand.src}
                alt={copy || brand.label ? '' : brand.name}
                width={brand.width}
                height={brand.height}
                style={{ width: `${brand.width}px`, height: `${brand.height}px` }}
              />
            </Show>
            <Show when={brand.label}>
              <span>{brand.label}</span>
            </Show>
          </>
        )}
      </Marquee>
    </Section>
  );
}

function Experience() {
  return (
    <Section
      id="experience"
      heading="Track record"
      lede="15+ years of delivering high-stakes engineering for global leaders and fast-moving startups."
      aside={
        <Button variant="ink" size="lg" href={SITE.resume} icon={Icon.download()}>
          Download
        </Button>
      }
    >
      <Timeline>
        <For each={experience}>
          {(job) => (
            <TimelineItem
              logo={
                <LogoTile
                  src={job.logo}
                  initials={job.initials}
                  background={job.logoBg}
                  fit={job.logoFill ? 'fill' : job.logoCover ? 'cover' : 'contain'}
                />
              }
              title={job.title}
              meta={[job.company, job.period].filter(Boolean).join(' · ')}
            >
              <Show when={job.description}>
                <p>{job.description}</p>
              </Show>
              <Show when={job.achievements.length}>
                <ul>
                  <For each={job.achievements}>{(item) => <li>{item}</li>}</For>
                </ul>
              </Show>
              <Show when={job.tech.length}>
                <Chips items={job.tech} />
              </Show>
            </TimelineItem>
          )}
        </For>
      </Timeline>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" heading="Technical stack" lede="The tools I reach for most.">
      <SpecGrid>
        <For each={skills}>
          {(group) => (
            <Spec term={group.title} description={group.description}>
              <Chips items={group.skills} />
            </Spec>
          )}
        </For>
      </SpecGrid>
    </Section>
  );
}

export function Home(props: { posts: PostSummary[] }) {
  return (
    <>
      <Hero
        actions={
          <>
            <Button variant="ink" size="lg" href="#experience">
              Resume
            </Button>
            <Button variant="secondary" size="lg" href={SITE.github} rel="me noopener">
              GitHub
            </Button>
            <Button variant="secondary" size="lg" href={SITE.linkedin} rel="me noopener">
              LinkedIn
            </Button>
          </>
        }
        lede="Senior software engineer with 15+ years shipping commerce, logistics and AI products at Nike, Apple and Mars. Currently at Walmart International."
      />
      <Show when={props.posts.length > 0}>
        <Posts posts={props.posts} />
      </Show>
      <Brands />
      <Experience />
      <Skills />
    </>
  );
}
