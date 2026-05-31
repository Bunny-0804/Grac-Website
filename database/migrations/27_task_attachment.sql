CREATE TYPE attachment_status AS ENUM('pending' , 'failed' , 'successfull' , 'suspicious');
ALTER TABLE task_attachment ADD COLUMN status attachment_status NOT NULL DEFAULT 'pending';