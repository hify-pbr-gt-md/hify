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
    pgm.createTable('user_moderations',{
        id: 'id',
        moderatorId: {
            type: 'text',
            notNull: true,
            references: '"user"',
            onDelete: 'CASCADE'
        },
        operation: {
            type: 'text',
            notNull: true,
            check: "operation IN ('suspend_user','unsuspend_user')"
        },
        targetId: {
            type: 'text',
            notNull: true,
            references: '"user"',
            onDelete: 'CASCADE'
        },
        reason: {
            type: 'text',
            notNull: true
        },
        createdAt: { type: 'timestamptz', notNull: true, default: pgm.func('NOW()') },
    })
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropTable('user_moderations')
};
