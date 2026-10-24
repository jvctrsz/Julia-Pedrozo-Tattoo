-- Available artwork does not require a title, while portfolio work keeps one.
ALTER TABLE "Image" ALTER COLUMN "title" DROP NOT NULL;

UPDATE "Image"
SET "title" = NULL
WHERE "type" = 'DISPONIVEL';
