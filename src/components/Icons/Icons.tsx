import classNames from 'classnames/bind';
import styles from './Icons.module.css';

const cx = classNames.bind(styles);

interface IProps {
  /** The text alternative. Leave it out when the text next to it says enough. */
  label?: string;
}

function a11y(label?: string) {
  return label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true as const };
}

const MEDALS = {
  1: 'Gouden medaille',
  2: 'Zilveren medaille',
  3: 'Bronzen medaille',
};

export function Medal({ rank }: { rank: keyof typeof MEDALS }) {
  return (
    <svg
      className={cx(styles.medal)}
      viewBox="0 0 20 24"
      {...a11y(MEDALS[rank])}
    >
      <path
        className={cx(styles.ribbon)}
        d="M3.5 1h5l1.5 4 1.5-4h5l-3.5 8.5h-6z"
      />
      <circle cx="10" cy="15.5" r="6.5" />
    </svg>
  );
}

export function WinnerStar({ label = 'Winnaar' }: IProps) {
  return (
    <svg className={cx(styles.star)} viewBox="0 0 24 24" {...a11y(label)}>
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" />
    </svg>
  );
}

export function Crown({ label = 'Bovenaan de ladder' }: IProps) {
  return (
    <svg className={cx(styles.crown)} viewBox="0 0 24 20" {...a11y(label)}>
      <path d="M2 4l5.5 5L12 2l4.5 7L22 4l-2 14H4z" />
    </svg>
  );
}

/** Marks a typed score that is not saved. A diamond, so it is no medal. */
export function UnsavedMark() {
  return (
    <svg className={cx(styles.unsaved)} viewBox="0 0 16 16" aria-hidden>
      <path d="M8 2l6 6-6 6-6-6z" />
    </svg>
  );
}

export function NoScoreIcon() {
  return (
    <svg className={cx(styles.line, 'dashed')} viewBox="0 0 16 16" aria-hidden>
      <circle cx="8" cy="8" r="6" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg className={cx(styles.line)} viewBox="0 0 16 16" aria-hidden>
      <path d="M3 8.5l3.5 3.5L13 4.5" />
    </svg>
  );
}

export function WarningIcon() {
  return (
    <svg className={cx(styles.line)} viewBox="0 0 16 16" aria-hidden>
      <path d="M8 2L1.5 13.5h13zM8 6.5v3.2M8 11.6v.2" />
    </svg>
  );
}

export function ChevronIcon() {
  return (
    <svg className={cx(styles.line)} viewBox="0 0 16 16" aria-hidden>
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}
