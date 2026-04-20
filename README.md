# Sequalise_Migration_NodeJs

## Sequelize CRUD + Migrations + Seeders Guide

This project uses:
- Node.js + Express
- Sequelize ORM
- MySQL
- `sequelize-cli` for migrations and seeders

## 1) Project Setup

```bash
cd /Users/learning/nodesequalisemigration/sequelize-crud
npm install
```

## 2) Database Configuration

Update DB config in `config/config.json` (development section):
- `username`
- `password`
- `database`
- `host`
- `dialect` (mysql)

Example:
```json
{
  "development": {
    "username": "root",
    "password": "your_password",
    "database": "nodesequelize",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

## 3) Run Server

Development (nodemon):
```bash
npm run dev
```

Production style:
```bash
npm start
```

---

## 4) Sequelize CLI Command Styles (Alternatives)

You can run Sequelize commands in any of these ways:

1) Recommended (local package):
```bash
npx sequelize-cli <command>
```

2) npm exec alternative:
```bash
npm exec sequelize-cli -- <command>
```

3) Direct local binary:
```bash
./node_modules/.bin/sequelize-cli <command>
```

4) Global install alternative (optional):
```bash
npm i -g sequelize-cli
sequelize-cli <command>
```

---

## 5) Create Models + Migrations
```bash
   npx sequelize-cli init 
   
   ```

### A) Generate User model with migration
```bash
npx sequelize-cli model:generate --name User --attributes firstName:string,lastName:string,email:string
```

### B) Generate Post model with migration
```bash
npx sequelize-cli model:generate --name Post --attributes title:string,content:string,userId:integer
```

This creates:
- model files in `models/`
- migration files in `migrations/`

---

## 6) Run and Rollback Migrations

### Run all pending migrations
```bash
npx sequelize-cli db:migrate
```

### Undo last migration
```bash
npx sequelize-cli db:migrate:undo
```

### Undo all migrations
```bash
npx sequelize-cli db:migrate:undo:all
```

### Undo all migrations up to a specific migration
```bash
npx sequelize-cli db:migrate:undo:all --to 20260401143203-create-user.js
```

---

## 7) Migration Operations (Create / Update / Delete schema)

Schema migrations are for table/column structure changes.

## A) Create table migration

Generate empty migration:
```bash
npx sequelize-cli migration:generate --name create-orders-table
```

In migration `up` use `queryInterface.createTable(...)`  
In `down` use `queryInterface.dropTable(...)`

## B) Add column migration

Generate:
```bash
npx sequelize-cli migration:generate --name add-city-to-users
```

Use:
- `queryInterface.addColumn('Users', 'city', { type: Sequelize.STRING })`
- rollback with `queryInterface.removeColumn('Users', 'city')`

## C) Update/modify column migration (type/null/default)

Generate:
```bash
npx sequelize-cli migration:generate --name update-user-email-column
```

Use in migration:
- `queryInterface.changeColumn('Users', 'email', { type: Sequelize.STRING, allowNull: false })`

Rollback in `down` with previous definition.

## D) Remove/Delete column migration

Generate:
```bash
npx sequelize-cli migration:generate --name remove-city-from-users
```

Use:
- `queryInterface.removeColumn('Users', 'city')`

Rollback:
- `queryInterface.addColumn('Users', 'city', { type: Sequelize.STRING })`

## E) Rename column migration

Generate:
```bash
npx sequelize-cli migration:generate --name rename-firstname-to-first_name
```

Use:
- `queryInterface.renameColumn('Users', 'firstName', 'first_name')`

Rollback:
- reverse rename.

---

## 8) Seeders (Insert/Update/Delete data)

Seeders are for data operations (not schema).

### A) Generate seeder
```bash
npx sequelize-cli seed:generate --name demo-user
```

### B) Insert seed data in a particular table (`Users`)

In seeder `up`:
- `queryInterface.bulkInsert('Users', [...])`

In `down`:
- `queryInterface.bulkDelete('Users', { email: 'john@test.com' }, {})`

Run all seeders:
```bash
npx sequelize-cli db:seed:all
```

Run one specific seeder:
```bash
npx sequelize-cli db:seed --seed 20260401144540-demo-user.js
```

### C) Update data in particular table/column

Example for update `city` in `Users`:
- `queryInterface.bulkUpdate('Users', { city: 'Prayagraj' }, {})`

Specific row update example:
- `queryInterface.bulkUpdate('Users', { email: 'newemail@test.com' }, { id: 1 })`

### D) Delete seeded data

Delete with condition:
- `queryInterface.bulkDelete('Users', { id: 1 }, {})`

Delete all rows in table:
- `queryInterface.bulkDelete('Users', null, {})`

Rollback seeders:
```bash
npx sequelize-cli db:seed:undo
npx sequelize-cli db:seed:undo --seed 20260401172527-update-user-city.js
npx sequelize-cli db:seed:undo:all
```

---

## 9) Model Data Types (Common)

Use inside model definitions (`models/*.js`) and migrations:

- `Sequelize.STRING` / `DataTypes.STRING`
- `Sequelize.TEXT` / `DataTypes.TEXT`
- `Sequelize.INTEGER` / `DataTypes.INTEGER`
- `Sequelize.BIGINT`
- `Sequelize.FLOAT`
- `Sequelize.DOUBLE`
- `Sequelize.DECIMAL(10,2)`
- `Sequelize.BOOLEAN`
- `Sequelize.DATE`
- `Sequelize.DATEONLY`
- `Sequelize.ENUM('A','B')`
- `Sequelize.JSON`
- `Sequelize.UUID`

Constraints/examples:
- `allowNull: false`
- `defaultValue: ''`
- `unique: true`
- `primaryKey: true`
- `autoIncrement: true`
- `references: { model: 'Users', key: 'id' }`

---

## 10) Typical End-to-End Flow

1. Generate model + migration
2. Edit migration if needed (constraints, indexes, foreign keys)
3. Run migration: `npx sequelize-cli db:migrate`
4. Generate seeder and add sample data
5. Run seeder: `npx sequelize-cli db:seed:all` (or one seeder)
6. Start API: `npm run dev`
7. If issue, rollback:
   - `db:seed:undo` or `db:seed:undo:all`
   - `db:migrate:undo` or `db:migrate:undo:all`

---

## 11) Useful Commands Quick List

```bash
# server
npm run dev
npm start

# generate
npx sequelize-cli model:generate --name User --attributes firstName:string,lastName:string,email:string
npx sequelize-cli migration:generate --name add-city-to-users
npx sequelize-cli seed:generate --name demo-user

# migration
npx sequelize-cli db:migrate
npx sequelize-cli db:migrate:undo
npx sequelize-cli db:migrate:undo:all

# seed
npx sequelize-cli db:seed:all
npx sequelize-cli db:seed --seed 20260401144540-demo-user.js
npx sequelize-cli db:seed:undo
npx sequelize-cli db:seed:undo:all
```

---

## 12) Notes

- Keep schema changes in migrations.
- Keep data insert/update/delete scripts in seeders.
- Always write both `up` and `down` for safe rollback.
- Prefer specific delete conditions in seeders (`bulkDelete` with where clause) to avoid accidental full delete.
