/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
/*
user_id: {
        type: 'integer',
        notNull: true,
        references: '"users"',
        onDelete: 'CASCADE',
    },
*/
export const up = (pgm) => {
    pgm.createTable('liked_tracks',{
        trackId: {
            type: 'integer',
            notNull: true,
            references: '"tracks"',
            onDelete: 'CASCADE',
        },
        userId: {
            type: 'text',
            notNull: true,
            references: '"user"',
            onDelete: 'CASCADE'
        },
        createdAt: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('liked_tracks');
};
