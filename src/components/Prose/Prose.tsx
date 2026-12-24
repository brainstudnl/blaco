import classNames from 'classnames/bind';
import { PropsWithChildren } from 'react';
import styles from './Prose.module.css';

const cx = classNames.bind(styles);

/**
 * A page of running text from an MDX file: the title on the page, the text on a
 * white sheet, at a readable line length.
 */
export function Prose({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <article className={cx(styles.base)}>
      <h1>{title}</h1>
      <div className={cx(styles.sheet)}>{children}</div>
    </article>
  );
}
