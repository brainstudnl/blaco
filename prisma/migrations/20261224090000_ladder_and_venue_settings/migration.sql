-- The sport becomes a setting: the ladder gets the number of points a match is
-- played to, and a tournament gets what its matches are played on.

-- CreateTable
CREATE TABLE `Ladder` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `winning_score` INTEGER NOT NULL DEFAULT 10,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- The ladder so far was played to 10.
INSERT INTO `Ladder` (`id`, `winning_score`) VALUES (1, 10);

-- AlterTable: the tournaments so far were played on courts.
ALTER TABLE `Tournament` ADD COLUMN `venue` ENUM('COURT', 'TABLE', 'FIELD', 'BOARD') NOT NULL DEFAULT 'COURT';
