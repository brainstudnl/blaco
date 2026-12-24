import { Tag } from 'primereact/tag';
import type { TTournamentStatus } from '@blaco/services/TournamentService';

const STATUSES: Record<
  TTournamentStatus,
  { label: string; severity: 'info' | 'warning' | 'success' }
> = {
  planned: { label: 'Gepland', severity: 'info' },
  active: { label: 'Bezig', severity: 'warning' },
  finished: { label: 'Afgerond', severity: 'success' },
};

interface IProps {
  status: TTournamentStatus;
}

export function StatusTag({ status }: IProps) {
  const { label, severity } = STATUSES[status];
  return <Tag value={label} severity={severity} />;
}
