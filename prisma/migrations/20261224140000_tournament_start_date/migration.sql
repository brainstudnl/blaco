-- A tournament gets the day it starts on. The tournaments so far start on the
-- day they were made.

-- AlterTable
ALTER TABLE `Tournament` ADD COLUMN `starts_on` DATE NULL;

UPDATE `Tournament` SET `starts_on` = DATE(`created_at`);

ALTER TABLE `Tournament` MODIFY `starts_on` DATE NOT NULL;
