ALTER TABLE admin_upload DROP COLUMN file_hash;
ALTER TABLE admin_upload ADD COLUMN file_hash varchar(64) NOT NULL;