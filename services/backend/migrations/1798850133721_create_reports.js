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
    pgm.createTable('reports',{
        id: 'uuid',
        userId: {
            type: 'text',
            notNull: true,
            references: '"user"',
            onDelete: 'CASCADE'
        },
        trackId: {
            type: 'integer',
            notNull: true,
            references: '"tracks"',
            onDelete: 'CASCADE',
        }
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable("reports")
};
