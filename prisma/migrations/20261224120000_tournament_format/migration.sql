-- A tournament gets a format: new partners each round (Americano) or fixed
-- teams. With fixed teams every player has the number of their team.

-- AlterTable: the tournaments so far were Americanos.
ALTER TABLE `Tournament` ADD COLUMN `format` ENUM('AMERICANO', 'FIXED_TEAMS') NOT NULL DEFAULT 'AMERICANO';

-- AlterTable
ALTER TABLE `TournamentPlayer` ADD COLUMN `team` INTEGER NULL;
