import classNames from 'classnames/bind';
import { PropsWithChildren } from 'react';
import styles from './Prose.module.css';

const cx = classNames.bind(styles);

/** Running text from an MDX file, at a readable line length. */
export function Prose({ children }: PropsWithChildren<{}>) {
  return <article className={cx(styles.base)}>{children}</article>;
}
