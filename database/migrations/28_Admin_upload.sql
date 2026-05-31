CREATE TYPE request_status_enum AS ENUM('pending' ,  'rejected' , 'uploaded');

CREATE TABLE adminUpload (  request_id SERIAL PRIMARY KEY , 
                            member_id INT NOT NULL ,
                            request_status request_status_enum NOT NULL ,
                            file_name VARCHAR(255) NULL ,
                            file_type VARCHAR(50) NOT NULL ,
                            task_id INT NOT NULL,
                            FOREIGN KEY (member_id) REFERENCES club_member(member_id) ON DELETE CASCADE ,
                            FOREIGN KEY (task_id) REFERENCES task(task_id) ON DELETE CASCADE);