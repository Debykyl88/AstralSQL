import { beforeAll, describe, expect, it } from "vitest";
import initSqlJs, { type SqlJsStatic } from "sql.js";
import {
  dropScript,
  listObjectsSql,
  parseObjects,
  quoteIdentifier,
} from "../src/lib/dropTables";
import { executeSQLiteScript } from "../src/lib/sqlScript";

let SQL: SqlJsStatic;
beforeAll(async () => {
  SQL = await initSqlJs();
});

describe("drop table scripts", () => {
  it("quotes identifiers for each engine", () => {
    expect(quoteIdentifier("mariadb", "odd`name")).toBe("`odd``name`");
    expect(quoteIdentifier("postgres", 'odd"name')).toBe('"odd""name"');
    expect(quoteIdentifier("sqlite", "users")).toBe('"users"');
  });

  it("drops one table and keeps foreign key checks on", () => {
    expect(dropScript("mysql", [{ name: "users", kind: "table" }], false)).toBe(
      "DROP TABLE `users`;",
    );
    expect(
      dropScript(
        "postgres",
        [{ schema: "public", name: "users", kind: "table" }],
        false,
      ),
    ).toBe('DROP TABLE "public"."users";');
  });

  it("drops everything in MariaDB with checks off and views first", () => {
    expect(
      dropScript(
        "mariadb",
        [
          { name: "a", kind: "table" },
          { name: "v", kind: "view" },
          { name: "s", kind: "sequence" },
        ],
        true,
      ),
    ).toBe(
      [
        "SET FOREIGN_KEY_CHECKS = 0;",
        "DROP VIEW IF EXISTS `v`;",
        "DROP TABLE IF EXISTS `a`;",
        "DROP SEQUENCE IF EXISTS `s`;",
        "SET FOREIGN_KEY_CHECKS = 1;",
      ].join("\n"),
    );
  });

  it("cascades a full PostgreSQL drop and disables SQLite foreign keys", () => {
    expect(
      dropScript(
        "postgres",
        [{ schema: "app", name: "a", kind: "table" }],
        true,
      ),
    ).toBe('DROP TABLE IF EXISTS "app"."a" CASCADE;');
    expect(dropScript("sqlite", [{ name: "a", kind: "table" }], true)).toBe(
      'PRAGMA foreign_keys = OFF;\nDROP TABLE IF EXISTS "a";\nPRAGMA foreign_keys = ON;',
    );
  });

  it("restores SQLite foreign keys after dropping every table", () => {
    const db = new SQL.Database();
    try {
      db.run("PRAGMA foreign_keys = ON");
      db.run(
        "CREATE TABLE parent(id INTEGER PRIMARY KEY); CREATE TABLE child(id INTEGER PRIMARY KEY, parent_id INTEGER REFERENCES parent(id));",
      );
      executeSQLiteScript(
        db,
        dropScript(
          "sqlite",
          [
            { name: "child", kind: "table" },
            { name: "parent", kind: "table" },
          ],
          true,
        ),
      );
      expect(db.exec("PRAGMA foreign_keys")[0].values).toEqual([[1]]);
      expect(
        db.exec(
          "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'",
        ),
      ).toEqual([]);
    } finally {
      db.close();
    }
  });

  it("reads object kinds from the listing query", () => {
    expect(listObjectsSql("mariadb")).toContain("DATABASE()");
    expect(
      parseObjects({
        columns: [],
        rows: [
          ["FiveM", "users", "BASE TABLE"],
          ["FiveM", "top_players", "VIEW"],
          [null, "t", "table"],
          ["FiveM", "ids", "SEQUENCE"],
        ],
        rowsAffected: 0,
        elapsedMs: 0,
        truncated: false,
      }),
    ).toEqual([
      { schema: "FiveM", name: "users", kind: "table" },
      { schema: "FiveM", name: "top_players", kind: "view" },
      { name: "t", kind: "table" },
      { schema: "FiveM", name: "ids", kind: "sequence" },
    ]);
  });
});
