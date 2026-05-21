export const up = (pgm) => {
  pgm.createTable('applications', {
    id: {
      type: 'VARCHAR(50)',
      primaryKey: true,
    },
    user_id: {
      type: 'VARCHAR(50)',
      references: 'users',
      onDelete: 'CASCADE',
    },
    job_id: {
      type: 'VARCHAR(50)',
      references: 'jobs',
      onDelete: 'CASCADE',
    },
    status: {
      type: 'TEXT',
      default: 'pending',
    },
    created_at: {
      type: 'TIMESTAMP',
      default: pgm.func('current_timestamp'),
    },
  });

  pgm.addConstraint(
    'applications',
    'unique_user_job_application',
    'UNIQUE(user_id, job_id)'
  );
};

export const down = (pgm) => {
  pgm.dropTable('applications');
};