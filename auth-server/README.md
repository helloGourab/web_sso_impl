# TODO

- register -> login
- refresh token
- input validation
- sql injection protection

## Local dev config

```bash
PORT=4000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=sso_auth

SESSION_SECRET=LNm^MAu5Or%8n^RN
JWT_SECRET=wF99P21dq*AoYfHt

```

## tables

```bash
+---------------+--------------+------+-----+-------------------+-------------------+
| Field         | Type         | Null | Key | Default           | Extra             |
+---------------+--------------+------+-----+-------------------+-------------------+
| id            | char(36)     | NO   | PRI | NULL              |                   |
| email         | varchar(255) | NO   | UNI | NULL              |                   |
| password_hash | varchar(255) | NO   |     | NULL              |                   |
| created_at    | timestamp    | YES  |     | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
+---------------+--------------+------+-----+-------------------+-------------------+

+------------+--------------+------+-----+---------+-------+
| Field      | Type         | Null | Key | Default | Extra |
+------------+--------------+------+-----+---------+-------+
| session_id | varchar(128) | NO   | PRI | NULL    |       |
| expires    | int unsigned | NO   |     | NULL    |       |
| data       | text         | YES  |     | NULL    |       |
+------------+--------------+------+-----+---------+-------+

```
