-- A tournament gets a way of scoring: share a fixed total, first to a number,
-- or any result. `points_per_match` is that total or number, and 0 when any
-- result counts.

-- AlterTable: the tournaments so far shared a fixed total.
ALTER TABLE `Tournament` ADD COLUMN `scoring` ENUM('TOTAL', 'FIRST_TO', 'FREE') NOT NULL DEFAULT 'TOTAL';
