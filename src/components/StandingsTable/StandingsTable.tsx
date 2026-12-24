import classNames from 'classnames/bind';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { DotRow } from '@blaco/components/DotRow';
import { Medal } from '@blaco/components/Icons';
import { PlayerChip } from '@blaco/components/PlayerChip';
import type { IStanding } from '@blaco/domain/standings';
import styles from './StandingsTable.module.css';

const cx = classNames.bind(styles);

interface IRow extends IStanding {
  name: string;
  tournaments?: number;
  /** The players of a fixed team: the row then stands for the team. */
  members?: { id: number; name: string }[];
}

interface IProps {
  standings: IRow[];
  /**
   * The ranking over all tournaments counts tournaments and shows the average
   * on a phone; a single tournament shows the point difference there.
   */
  overall?: boolean;
  /** The rows are fixed teams, not players. */
  teams?: boolean;
}

const average = new Intl.NumberFormat('nl', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const formatAverage = (row: IRow) =>
  row.played ? average.format(row.average) : '–';
const formatDifference = (row: IRow) =>
  row.difference > 0 ? `+${row.difference}` : `${row.difference}`;

/**
 * The medal, and with it the colour of the row, is for the top three once they
 * have played. Ties share it.
 */
function getMedal({ rank, played }: IRow) {
  if (played === 0) return null;

  return rank === 1 || rank === 2 || rank === 3 ? rank : null;
}

function renderRank(row: IRow) {
  const medal = getMedal(row);

  return (
    <span className={cx(styles.rankValue)}>
      <span className={cx(styles.rankNumber)}>{row.rank}</span>
      {medal ? <Medal rank={medal} /> : null}
    </span>
  );
}

export function StandingsTable({
  standings,
  overall = false,
  teams = false,
}: IProps) {
  function renderPlayer(row: IRow) {
    return (
      <>
        {row.members ? (
          <span className={cx(styles.members)}>
            {row.members.map((member) => (
              <PlayerChip key={member.id} name={member.name} />
            ))}
          </span>
        ) : (
          <PlayerChip name={row.name} />
        )}
        <DotRow
          className={cx(styles.counts)}
          items={[
            `${row.played} gespeeld`,
            `${row.wins} gewonnen`,
            overall
              ? `gemiddeld ${formatAverage(row)}`
              : `saldo ${formatDifference(row)}`,
          ]}
        />
      </>
    );
  }

  // PrimeReact styles header and body cells through separate props.
  const cells = (...classes: string[]) => ({
    headerClassName: cx(...classes),
    bodyClassName: cx(...classes),
  });
  // Only shown from 768px: on a phone the line under the name has the counts.
  const wide = cells(styles.number, styles.wide);

  return (
    <DataTable
      value={standings}
      dataKey="playerId"
      className={cx(styles.base)}
      rowClassName={(row: IRow) => {
        const medal = getMedal(row);

        return medal ? cx(`medal${medal}`) : '';
      }}
    >
      <Column
        header={
          <>
            <span aria-hidden>#</span>
            <span className="p-hidden-accessible">Plek</span>
          </>
        }
        {...cells(styles.rank)}
        body={renderRank}
      />
      <Column
        header={teams ? 'Team' : 'Speler'}
        {...cells(styles.player)}
        body={renderPlayer}
      />
      {overall ? (
        <Column field="tournaments" header="Toernooien" {...wide} />
      ) : null}
      <Column field="played" header="Gespeeld" {...wide} />
      <Column field="wins" header="Gewonnen" {...wide} />
      <Column header="Saldo" {...wide} body={formatDifference} />
      <Column header="Gemiddeld" {...wide} body={formatAverage} />
      <Column
        field="pointsFor"
        header="Punten"
        {...cells(styles.number, styles.points)}
      />
    </DataTable>
  );
}
