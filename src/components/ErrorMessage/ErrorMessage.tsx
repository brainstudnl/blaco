import classNames from 'classnames/bind';
import { PropsWithChildren } from 'react';
import { WarningIcon } from '../Icons';
import styles from './ErrorMessage.module.css';

const cx = classNames.bind(styles);

interface IProps {
  id?: string;
  className?: string;
  /** Waits for a pause before it is read aloud, for a hint while typing. */
  polite?: boolean;
}

/** An error below a field or above the buttons: an icon and text, read aloud. */
export function ErrorMessage({
  id,
  className,
  polite,
  children,
}: PropsWithChildren<IProps>) {
  return (
    <p
      id={id}
      role={polite ? 'status' : 'alert'}
      className={cx(styles.base, className)}
    >
      <WarningIcon />
      <span>{children}</span>
    </p>
  );
}
