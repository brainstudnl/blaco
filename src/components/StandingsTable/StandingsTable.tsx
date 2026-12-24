import classNames from 'classnames/bind';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { PlayerChip } from '@blaco/components/PlayerChip';
import type { IStanding } from '@blaco/domain/standings';
import styles from './StandingsTable.module.css';

const cx = classNames.bind(styles);

interface IRow extends IStanding {
  name: string;
  tournaments?: number;
}

interface IProps {
  standings: IRow[];
  /** Adds a column with the number of tournaments a player took part in. */
  showTournaments?: boolean;
  emptyMessage?: string;
}

const average = new Intl.NumberFormat('nl', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function StandingsTable({
  standings,
  showTournaments = false,
  emptyMessage = 'Nog geen wedstrijden gespeeld',
}: IProps) {
  return (
    <DataTable
      value={standings}
      dataKey="playerId"
      stripedRows
      size="small"
      className={cx(styles.base)}
      emptyMessage={emptyMessage}
    >
      <Column field="rank" header="#" className={cx(styles.narrow)} />
      <Column
        header="Speler"
        className={cx(styles.player)}
        body={(row: IRow) => <PlayerChip name={row.name} />}
      />
      {showTournaments ? (
        <Column
          field="tournaments"
          header="Toernooien"
          className={cx(styles.number, styles.wide)}
          headerClassName={cx(styles.number, styles.wide)}
        />
      ) : null}
      <Column
        field="played"
        header="Gespeeld"
        className={cx(styles.number)}
        headerClassName={cx(styles.number)}
      />
      <Column
        field="wins"
        header="Gewonnen"
        className={cx(styles.number)}
        headerClassName={cx(styles.number)}
      />
      <Column
        header="Saldo"
        className={cx(styles.number, styles.wide)}
        headerClassName={cx(styles.number, styles.wide)}
        body={(row: IRow) =>
          row.difference > 0 ? `+${row.difference}` : row.difference
        }
      />
      <Column
        header="Gemiddeld"
        className={cx(styles.number, styles.wide)}
        headerClassName={cx(styles.number, styles.wide)}
        body={(row: IRow) => (row.played ? average.format(row.average) : '–')}
      />
      <Column
        field="pointsFor"
        header="Punten"
        className={cx(styles.number, styles.points)}
        headerClassName={cx(styles.number)}
      />
    </DataTable>
  );
}
