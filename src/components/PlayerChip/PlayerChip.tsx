import classNames from 'classnames/bind';
import { WinnerStar } from '@blaco/components/Icons';
import { UserAvatar } from '@blaco/components/UserAvatar';
import styles from './PlayerChip.module.css';

const cx = classNames.bind(styles);

interface IProps {
  name: string;
  winner?: boolean;
}

/** A player's avatar with their name next to it. */
export function PlayerChip({ name, winner }: IProps) {
  return (
    <span className={cx(styles.base, { winner })}>
      <UserAvatar name={name} size="small" />
      {/* Tables limit the number of lines through this class. */}
      <span className={cx(styles.name, 'player-name')}>
        {winner ? <NameWithStar name={name} /> : name}
      </span>
    </span>
  );
}

/**
 * Keeps the star on the line of the last letters, so it never stands alone.
 * Only a few letters are held together: a long last word can still break.
 */
function NameWithStar({ name }: { name: string }) {
  const characters = Array.from(name);
  const lastWord = Array.from(name.split(' ').pop() ?? '');
  const split = characters.length - Math.min(lastWord.length, 3);

  return (
    <>
      {characters.slice(0, split).join('')}
      <span className={cx(styles.end)}>
        {characters.slice(split).join('')} <WinnerStar />
      </span>
    </>
  );
}
