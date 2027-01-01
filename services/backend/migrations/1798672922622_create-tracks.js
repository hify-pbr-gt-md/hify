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
    pgm.createTable('tracks', {
        id: 'id',
        title: { type: 'text', notNull: true },
        genre: { type: 'text', notNull: true },
        license: { type: 'text', notNull: true },
        attribution: { type: 'text', notNull: true, default: 'A Song on Hify' },
        hasStems: { type: 'boolean', notNull: true, default: false },
        visibility: { type: 'text', notNull: true, check: "visibility IN ('draft', 'published', 'removed')" },
        length: { type: 'integer', notNull: true },
        bpm: { type: 'integer' },
        key: { type: 'text' },
        createdAt: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
        publishedAt: { type: 'timestamptz' }
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('tracks')
};
