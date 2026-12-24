import classNames from 'classnames/bind';
import { Crown } from '../Icons';
import { UserAvatar } from '../UserAvatar';
import styles from './Level.module.css';

const cx = classNames.bind(styles);

interface IProps {
  level: number;
  players?: { id: number; name: string }[];
}

export function Level({ players, level }: IProps) {
  const isTop = level === 1;

  return players?.length ? (
    <ul className={cx(styles.base, `level-${level}`)}>
      {players.map(({ name, id }) => (
        <li key={id} className={cx(styles.player)}>
          {isTop ? (
            <span className={cx(styles.crown)}>
              <Crown />
            </span>
          ) : null}
          <UserAvatar name={name} size={isTop ? 'xlarge' : 'large'}>
            <span className={cx(styles.place)}>
              <span className="p-hidden-accessible">Trede </span>
              {level}
            </span>
          </UserAvatar>
          <span className={cx(styles.name)}>{name}</span>
        </li>
      ))}
    </ul>
  ) : null;
}
