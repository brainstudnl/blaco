import classNames from 'classnames/bind';
import styles from './DotRow.module.css';

const cx = classNames.bind(styles);

interface IProps {
  items: string[];
  className?: string;
}

/** Short facts on one line with a middle dot between them. */
export function DotRow({ items, className }: IProps) {
  return (
    <span className={cx(styles.base, className)}>
      {items.map((item) => (
        <span key={item} className={cx(styles.item)}>
          {item}
        </span>
      ))}
    </span>
  );
}
