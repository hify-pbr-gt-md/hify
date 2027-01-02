/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createTable('artists', {
        userId: { type: 'text', notNull: true, references: '"user"', onDelete: 'CASCADE', primaryKey: true },
        slug: { type: 'varchar(32)', notNull: true, unique: true },
        displayName: { type: 'varchar(32)', notNull: true },
        bio: { type: 'varchar(512)', notNull: false },
        createdAt: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('artists')
};
