export const up = (pgm) => {
  pgm.createTable('documents', {
    documentid: {
      type: 'VARCHAR(50)',
      primaryKey: true,
    },
    user_id: {
      type: 'VARCHAR(50)',
      references: 'users',
      onDelete: 'CASCADE',
    },
    filename: {
      type: 'TEXT',
      notNull: true,
    },
    filepath: {
      type: 'TEXT',
      notNull: true,
    },
    size: {
      type: 'INTEGER',
      notNull: true,
    },
    created_at: {
      type: 'TIMESTAMP',
      default: pgm.func('current_timestamp'),
    },
  });
};

export const down = (pgm) => {
  pgm.dropTable('documents');
};