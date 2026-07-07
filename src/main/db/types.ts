export type StatementRunResult = {
  changes: number
  lastInsertRowid: number | bigint
}

export type DatabaseStatement = {
  all: (...params: unknown[]) => unknown[]
  get: (...params: unknown[]) => unknown
  run: (...params: unknown[]) => StatementRunResult
}

export type DatabaseConnection = {
  exec: (sql: string) => void
  prepare: (sql: string) => DatabaseStatement
  close: () => void
}
