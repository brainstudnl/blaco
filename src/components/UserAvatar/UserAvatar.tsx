import classNames from 'classnames/bind';
import Image from 'next/image';
import { PropsWithChildren, useState } from 'react';
import { getAvatarUrl } from '@blaco/utils/getAvatarUrl';
import { getInitials } from '@blaco/utils/getInitials';
import styles from './UserAvatar.module.css';

const cx = classNames.bind(styles);

interface IProps {
  name: string;
  size?: TSize;
}

type TSize = 'small' | 'medium' | 'large' | 'xlarge';

const SIZES: Record<TSize, number> = {
  small: 28,
  medium: 50,
  large: 75,
  xlarge: 100,
};

/** A player's photo, or their initials when there is none. */
export function UserAvatar({
  name,
  size = 'medium',
  children,
}: PropsWithChildren<IProps>) {
  const url = getAvatarUrl(name);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  return (
    <div className={cx(styles.base, size, 'avatar__base')}>
      <span className={cx(styles.circle, 'avatar__image')}>
        <span aria-hidden>{getInitials(name)}</span>
        {/* next/image also reports an error from before React attached. */}
        {failedUrl === url ? null : (
          <Image
            className={cx(styles.photo)}
            src={url}
            onError={() => setFailedUrl(url)}
            // Empty: the name is always next to the avatar.
            alt=""
            width={SIZES[size]}
            height={SIZES[size]}
          />
        )}
      </span>
      {children}
    </div>
  );
}
