import classNames from 'classnames/bind';
import Link from 'next/link';
import { PropsWithChildren } from 'react';
import { ChevronIcon } from '../Icons';
import styles from './CardList.module.css';

const cx = classNames.bind(styles);

interface IListProps {
  /** Puts short cards next to each other on a wide screen. */
  columns?: boolean;
}

export function CardList({ columns, children }: PropsWithChildren<IListProps>) {
  return <ul className={cx(styles.list, { columns })}>{children}</ul>;
}

interface ICardProps {
  /** Makes the whole card one link, with a shadow and a chevron. */
  href?: string;
}

export function Card({ href, children }: PropsWithChildren<ICardProps>) {
  return (
    <li className={cx(styles.item)}>
      {href ? (
        <Link href={href} className={cx(styles.card, styles.linked)}>
          <span className={cx(styles.content)}>{children}</span>
          <ChevronIcon />
        </Link>
      ) : (
        <div className={cx(styles.card)}>
          <div className={cx(styles.content)}>{children}</div>
        </div>
      )}
    </li>
  );
}
