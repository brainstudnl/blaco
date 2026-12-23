import classNames from 'classnames/bind';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import { PrimeReactContext } from 'primereact/api';
import { Button } from 'primereact/button';
import { Fragment, PropsWithChildren, useContext, useState } from 'react';
import styles from './Layout.module.css';

const cx = classNames.bind(styles);

const LINKS = [
  { href: '/', label: 'Ranglijst' },
  { href: '/tournaments', label: 'Toernooien' },
  { href: '/ladder', label: 'Ladder' },
  { href: '/players', label: 'Spelers' },
];

function isActive(currentPath: string | null, href: string) {
  if (!currentPath) return false;
  return href === '/' ? currentPath === '/' : currentPath.startsWith(href);
}

interface IProps extends PropsWithChildren<{}> {}

export function Layout({ children }: IProps) {
  const { changeTheme } = useContext(PrimeReactContext);
  const [theme, setTheme] = useState('dark');
  const router = useRouter();
  const currentPath = usePathname();
  // The ladder is its own section, with its own action and rules.
  const inLadder = isActive(currentPath, '/ladder');

  function handleChangeTheme() {
    const newTheme = theme === 'dark' ? 'light' : 'dark';

    changeTheme?.(
      `lara-${theme}-purple`,
      `lara-${newTheme}-purple`,
      'theme-link',
    );

    setTheme(newTheme);
  }

  return (
    <Fragment>
      <nav className={cx(styles.nav)}>
        <div className={cx(styles.navInner)}>
          <div className={cx(styles.links)}>
            {LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={isActive(currentPath, href) ? 'active' : ''}
                aria-current={isActive(currentPath, href) ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </div>
          {inLadder ? (
            <Button
              label="Wedstrijd registreren"
              size="small"
              onClick={() => router.push('/ladder/matches/create')}
            />
          ) : (
            <Button
              label="Nieuw toernooi"
              size="small"
              onClick={() => router.push('/tournaments/create')}
            />
          )}
        </div>
      </nav>
      <main className={cx(styles.main)}>
        <Button
          className={cx(styles.theme)}
          onClick={handleChangeTheme}
          icon={cx('pi', theme === 'dark' ? 'pi-sun' : 'pi-moon')}
          aria-label={theme === 'dark' ? 'Licht thema' : 'Donker thema'}
        />
        <Link
          href={inLadder ? '/ladder/rules' : '/rules'}
          className={cx(styles.rules)}
          aria-label="Spelregels"
        >
          <i className="pi pi-question-circle" />
        </Link>

        {children}
      </main>
    </Fragment>
  );
}
