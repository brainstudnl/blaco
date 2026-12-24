import classNames from 'classnames/bind';
import Link from 'next/link';
import { PropsWithChildren } from 'react';
import styles from './EmptyState.module.css';

const cx = classNames.bind(styles);

interface IProps {
  /** The next step, when it is on another page. */
  link?: { href: string; label: string };
}

export function EmptyState({ link, children }: PropsWithChildren<IProps>) {
  return (
    <div className={cx(styles.base)}>
      <p>{children}</p>
      {link ? (
        <Link href={link.href} className="link">
          {link.label}
        </Link>
      ) : null}
    </div>
  );
}
