# API Job (Express + PostgreSQL)

Project backend REST API for job postings and job applications.

## Tech Stack
- **Node.js** (ES Modules)
- **Express**
- **PostgreSQL** (`pg`)
- **jsonwebtoken** (Access Token & Refresh Token)
- **Joi** (request validation)
- **multer** (file upload for documents)
- **node-pg-migrate** (database migrations)

## Base URL
The API is mounted in `src/routes/index.js`:
- `/authentications`
- `/users`
- `/companies`
- `/categories`
- `/jobs`
- `/applications`
- `/bookmarks`
- `/documents`
- `/profile`

### Login
`POST /authentications`
- Body: `{ "email": string, "password": string }`

### Refresh token
`PUT /authentications`
- Body: `{ "refreshToken": string }`

### Logout
`DELETE /authentications`
- Body: `{ "refreshToken": string }`
- Requires auth middleware in route

## Documents (Upload & List)
Static files served from:
- `GET /uploads/*` (mapped to local `uploads/`)

### List documents
`GET /documents`
- Public

### Get document by id
`GET /documents/:id`
- Public

### Upload document
`POST /documents`
- Requires auth
- Content-Type: `multipart/form-data`
- Field name: **`document`**
- Allowed extensions: `.pdf`, `.doc`, `.docx`
- Size limit: **5MB**

### Delete document
`DELETE /documents/:id`
- Requires auth
- Only the document owner can delete

## Users
### Register
`POST /users`
- Body: `{ "name", "email", "password", "role?" }`
- `role`: `admin` or `user` (default `user`)

### Get user by id
`GET /users/:id`
- Public

## Profile (Me)
All profile routes require auth.

- `GET /profile` – current user profile
- `GET /profile/applications` – applications of current user
- `GET /profile/bookmarks` – bookmarks of current user

## Companies
Public read, auth for create/update/delete.

- `GET /companies` – list
- `GET /companies/:id` – detail

### Create company
`POST /companies`
- Requires auth
- Body validated by Joi

### Update company
`PUT /companies/:id`
- Requires auth

### Delete company
`DELETE /companies/:id`
- Requires auth

## Categories
Public read, auth for create/update/delete.

- `GET /categories` – list
- `GET /categories/:id` – detail

### Create category
`POST /categories`
- Requires auth

### Update category
`PUT /categories/:id`
- Requires auth

### Delete category
`DELETE /categories/:id`
- Requires auth
- Will fail if still used by any job

## Jobs
Public read.
Create/update/delete requires auth.

- `GET /jobs` – list (supports query filters)
  - Query params: `title`, `company-name`
- `GET /jobs/:id` – detail
- `GET /jobs/company/:companyId` – jobs by company
- `GET /jobs/category/:categoryId` – jobs by category

### Create job
`POST /jobs`
- Requires auth
- Body fields (validated):
  - `company_id`, `category_id`
  - `title`, `description`
  - `job_type`, `experience_level`, `location_type`, `location_city`
  - `salary_min`, `salary_max`, `is_salary_visible`, `status`

### Update job
`PUT /jobs/:id`
- Requires auth
- Only provided fields will be updated

### Delete job
`DELETE /jobs/:id`
- Requires auth

## Applications
Auth behavior (see routes):
- In `src/routes/applicationRoutes.js`:
  - `router.use(authMiddleware);` applies to all routes

Endpoints:
- `POST /applications` – submit application
- `GET /applications` – list all applications
- `GET /applications/user/:userId` – applications by user
- `GET /applications/job/:jobId` – applications by job
- `GET /applications/:id` – application detail
- `PUT /applications/:id` – update status (pending/accepted/rejected)
- `DELETE /applications/:id` – delete (owner only)

### Create bookmark
`POST /jobs/:jobId/bookmark`
- Requires auth

### Get bookmark by id (for a job)
`GET /jobs/:jobId/bookmark/:id`
- Requires auth
- Returns bookmark for the authenticated user

### Delete bookmark
`DELETE /jobs/:jobId/bookmark`
- Requires auth

### List all bookmarks
`GET /bookmarks`
- Requires auth

## Database Migrations (Schema)
Tables created in `migrations/`:
- `users` (with enum `user_role`)
- `companies`
- `categories`
- `jobs` (with enums: `job_type_enum`, `experience_level_enum`, `location_type_enum`, `job_status_enum`)
- `applications` (unique `(user_id, job_id)`)
- `bookmarks` (unique `(user_id, job_id)`)
- `documents`
- `authentications` (refresh tokens)

