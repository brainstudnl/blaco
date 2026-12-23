import classNames from 'classnames/bind';
import { UserAvatar } from '@blaco/components/UserAvatar';
import styles from './PlayerChip.module.css';

const cx = classNames.bind(styles);

interface IProps {
  name: string;
}

/** A player's avatar with their name next to it. */
export function PlayerChip({ name }: IProps) {
  return (
    <span className={cx(styles.base)}>
      <UserAvatar name={name} size="small" />
      {/* Tables limit the number of lines through this class. */}
      <span className={cx(styles.name, 'player-name')}>{name}</span>
    </span>
  );
}
