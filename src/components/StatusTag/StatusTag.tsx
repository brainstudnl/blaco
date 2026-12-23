import classNames from 'classnames/bind';
import { Tag } from 'primereact/tag';
import type { TTournamentStatus } from '@blaco/services/TournamentService';
import styles from './StatusTag.module.css';

const cx = classNames.bind(styles);

// Each status has its own icon shape, so colour is not needed to tell them apart.
const STATUSES: Record<TTournamentStatus, { label: string; icon: string }> = {
  planned: { label: 'Gepland', icon: 'pi pi-clock' },
  active: { label: 'Bezig', icon: 'pi pi-play' },
  finished: { label: 'Afgerond', icon: 'pi pi-check' },
};

interface IProps {
  status: TTournamentStatus;
}

export function StatusTag({ status }: IProps) {
  const { label, icon } = STATUSES[status];
  return <Tag value={label} icon={icon} className={cx(status)} />;
}
