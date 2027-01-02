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
    pgm.createTable('reviews',{
        id: 'id',
        userid: {
            type: 'integer',
            notNull: true,
            references: '"user"',
            onDelete: 'CASCADE',
        },
        trackId: {
            type: 'integer',
            notNull: true,
            references: '"tracks"',
            onDelete: 'CASCADE',
        },
        rating: {
            type: 'integer',
            notNull: true,
            check: "rating BETWEEN 1 AND 5"
        },
        comment: {
            type: 'string',
            notNull: false
        },
        createdAt: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
        publishedAt: { type: 'timestamptz' }
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('reviews');
};
