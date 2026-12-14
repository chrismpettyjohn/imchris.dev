import { SITE } from '../site';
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
} from '@ex-operato/design-kit';

function Posts(props: { posts: PostSummary[] }) {
  return (
    <Section id="posts" heading="Posts">
      <div className="dk-post-scroll post-scroll">
        <PostList posts={props.posts} format={formatDate} />
      </div>
    </Section>
  );
}

function Brands() {
  return (
    <Section className="brands">
      <Meta as="p">Trusted by teams at</Meta>
      <Marquee items={brands} label="Companies I've worked with">
        {(brand, copy) => (
          <>
            {brand.src && (
              <img
                className={brand.invertOnDark ? 'ink' : undefined}
                src={brand.src}
                alt={copy || brand.label ? '' : brand.name}
                width={brand.width}
                height={brand.height}
                style={{ width: `${brand.width}px`, height: `${brand.height}px` }}
              />
            )}
            {brand.label && <span>{brand.label}</span>}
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
        {experience.map((job) => (
            <TimelineItem
              key={`${job.company}-${job.period}`}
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
              {job.description && <p>{job.description}</p>}
              {job.achievements.length > 0 && (
                <ul>
                  {job.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {job.tech.length > 0 && <Chips items={job.tech} />}
            </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" heading="Technical stack" lede="The tools I reach for most.">
      <SpecGrid>
        {skills.map((group) => (
            <Spec key={group.title} term={group.title} description={group.description}>
              <Chips items={group.skills} />
            </Spec>
        ))}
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
      />
      {props.posts.length > 0 && <Posts posts={props.posts} />}
      <Brands />
      <Experience />
      <Skills />
    </>
  );
}
