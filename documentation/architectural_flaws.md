# Architectural Review & Identified Flaws

During the review of the controllers and queries, multiple critical issues were discovered that will cause the application to crash or behave incorrectly. These are the suggestions from the previous plan:

### 1. `UploadTaskAttachment.js` done
- **Incorrect Loop Logic**: The validation uses `for(const type in valid)`. This iterates over array *indices* (0, 1, 2...) instead of values. Therefore, `type === data.file_type` will never be true, and the controller will *always* return a `403 Invalid file type` error. (Fix: Use `for(const type of valid)` or `valid.includes(data.file_type)`).
- **`URL` instantiation**: It uses `new url(...)` instead of the correct `new URL(...)`.
- **Undefined Variable**: It sets `worker_url.searchParams.set('key', data.filePath);` but `filePath` is a local variable, not attached to `data`. It should be just `filePath`.
- **Misnamed Function**: The controller function is confusingly named `const deleteMember = async (req, res) => { ... }` instead of something like `uploadAttachment`.

### 2. SQL Query Parameter Mismatches (`queries/task_table.js`) done
- The `uploadAttachment` query expects **6 parameters**: `($1, $2, $3, $4, $5, $6)`.
- However, `UploadTaskAttachment.js` only provides **5 parameters**. This will throw a PostgreSQL error at runtime.
- Similarly, `UploadAdminAttachment.js` uses the same query but only  provides **4 parameters**.

### 3. Missing `file_hash` in `admin_upload` insertions done
- The `admin_upload` table has a `NOT NULL` constraint on the `file_hash` column (added in migration 34).
- The `adminUpload` query (`INSERT INTO admin_upload(member_id, file_name, file_type, task_id) VALUES...`) and the `RequestAdminUpload.js` controller do not include the `file_hash`. This will result in a database error when a member requests an upload.

### 4. Unconnected Routes done
- The new upload controllers (`RequestAdminUpload`, `UploadAdminAttachment`, `viewUploadRequests`, `UploadTaskAttachment`) are currently orphaned. They are not imported or routed in `adminRouter.js`, `memberRouter.js`, or `userRouter.js`. You will need to link these to the appropriate router to make the upload features accessible.
