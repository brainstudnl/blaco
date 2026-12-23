import classNames from 'classnames/bind';
import Link from 'next/link';
import { PropsWithChildren } from 'react';
import styles from './PageHeader.module.css';

const cx = classNames.bind(styles);

interface IProps {
  title: string;
  links?: { href: string; label: string }[];
}

/** The page's title, its intro or meta line, and links to related pages. */
export function PageHeader({
  title,
  links,
  children,
}: PropsWithChildren<IProps>) {
  return (
    <header className={cx(styles.base)}>
      <div className={cx(styles.text)}>
        <h1>{title}</h1>
        {children ? <div className={cx(styles.intro)}>{children}</div> : null}
      </div>
      {links ? (
        <div className={cx(styles.links)}>
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="link">
              {label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
