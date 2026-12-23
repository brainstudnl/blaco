import classNames from 'classnames/bind';
import { CheckIcon, NoScoreIcon, UnsavedMark } from '@blaco/components/Icons';
import styles from './SaveState.module.css';

const cx = classNames.bind(styles);

interface IProps {
  isChanged: boolean;
  isStored: boolean;
}

/** Tells a stored score from a typed one, with a text and its own icon. */
export function SaveState({ isChanged, isStored }: IProps) {
  return (
    <span
      className={cx(styles.base, { unsaved: isChanged })}
      aria-live="polite"
    >
      {isChanged ? (
        <>
          <UnsavedMark />
          Niet opgeslagen
        </>
      ) : isStored ? (
        <>
          <CheckIcon />
          Opgeslagen
        </>
      ) : (
        <>
          <NoScoreIcon />
          Nog geen uitslag
        </>
      )}
    </span>
  );
}
