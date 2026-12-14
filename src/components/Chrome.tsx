import { SITE } from '../site';
import { Brand, Footer, Navbar, Portrait } from '@ex-operato/design-kit';

export function SiteHeader(props: { home: boolean }) {
  return (
    <Navbar
      tone="plain"
      sticky={false}
      brand={
        <Brand
          href="/"
          large
          badge={false}
          mark={<Portrait src="/img/its-me.jpeg" size={48} />}
          name={SITE.name}
          nameAs={props.home ? 'h1' : 'span'}
        />
      }
    />
  );
}

export function SiteFooter() {
  return (
    <Footer
      start={`© ${new Date().getFullYear()} ${SITE.name}`}
      links={[
        { label: 'GitHub', href: SITE.github, rel: 'me noopener' },
        { label: 'LinkedIn', href: SITE.linkedin, rel: 'me noopener' },
        { label: 'RSS', href: '/rss.xml' },
      ]}
    />
  );
}
