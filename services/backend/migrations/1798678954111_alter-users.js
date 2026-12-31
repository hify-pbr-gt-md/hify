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
    pgm.addColumns('user', {
        role: { type: 'text', check: "role IN ('listener', 'artist', 'moderator')", notNull: true, default: 'listener' },
        locale: { type: 'text', check: 'LENGTH(locale) = 2', notNull: true, default: 'en' },
        suspended_at: { type: 'timestamptz' }
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropColumns('user', ['role', 'locale', 'suspended_at'])
};
