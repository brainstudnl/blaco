import classNames from 'classnames/bind';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Fragment, PropsWithChildren, useLayoutEffect } from 'react';
import { getSection } from '@blaco/utils/getSection';
import styles from './Layout.module.css';

const cx = classNames.bind(styles);

const LINKS = [
  { href: '/', label: 'Ranglijst' },
  { href: '/tournaments', label: 'Toernooien' },
  { href: '/ladder', label: 'Ladder' },
  { href: '/players', label: 'Spelers' },
];

function isActive(route: string, href: string) {
  return href === '/' ? route === '/' : route.startsWith(href);
}

interface IProps extends PropsWithChildren<{}> {}

export function Layout({ children }: IProps) {
  // The route, not the address: an unknown id shows the neutral 404 page.
  const { pathname } = useRouter();
  const section = getSection(pathname);
  // The ladder is its own section, with its own action.
  const action =
    section === 'foosball'
      ? { href: '/ladder/matches/create', label: 'Wedstrijd registreren' }
      : { href: '/tournaments/create', label: 'Nieuw toernooi' };

  // _document sets it for the first page, this follows client navigation.
  useLayoutEffect(() => {
    document.documentElement.dataset.section = section;
  }, [section]);

  // Rendered twice, so the focus order matches the screen at both widths.
  const actionLink = (className: string) => (
    <Link
      href={action.href}
      className={cx(
        'p-button p-component p-button-secondary',
        styles.action,
        className,
      )}
    >
      {action.label}
    </Link>
  );

  return (
    <Fragment>
      <header className={cx(styles.header)} data-section="neutral">
        <div className={cx(styles.inner)}>
          <Link href="/" className={cx(styles.brand)}>
            Brainstud Padel
          </Link>
          {actionLink(styles.phoneOnly)}
          <nav className={cx(styles.tabs)} aria-label="Hoofdmenu">
            {LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cx(styles.tab)}
                aria-current={isActive(pathname, href) ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          {actionLink(styles.desktopOnly)}
        </div>
      </header>
      <main className={cx(styles.main)}>{children}</main>
    </Fragment>
  );
}
