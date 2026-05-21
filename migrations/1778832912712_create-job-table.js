export const up = (pgm) => {
  // 1. Buat tipe data ENUM yang diperlukan terlebih dahulu
  pgm.createType('job_type_enum', ['full-time', 'part-time', 'contract', 'internship']);
  pgm.createType('experience_level_enum', ['junior', 'mid', 'senior', 'lead']);
  pgm.createType('location_type_enum', ['remote', 'onsite', 'hybrid']);
  pgm.createType('job_status_enum', ['open', 'closed']);

  // 2. Buat tabel jobs dengan kolom yang sesuai payload
  pgm.createTable('jobs', {
    id: {
      type: 'VARCHAR(50)',
      primaryKey: true,
    },
    company_id: {
      type: 'VARCHAR(50)',
      references: 'companies',
      onDelete: 'CASCADE',
      notNull: true, // Ditambahkan notNull agar relasi wajib diisi
    },
    category_id: {
      type: 'VARCHAR(50)',
      references: 'categories',
      onDelete: 'CASCADE',
      notNull: true,
    },
    title: {
      type: 'TEXT',
      notNull: true,
    },
    description: {
      type: 'TEXT',
      notNull: true,
    },
    job_type: {
      type: 'job_type_enum',
      notNull: true,
    },
    experience_level: {
      type: 'experience_level_enum',
      notNull: true,
    },
    location_type: {
      type: 'location_type_enum',
      notNull: true,
    },
    location_city: {
      type: 'VARCHAR(100)',
    },
    salary_min: {
      type: 'INTEGER',
    },
    salary_max: {
      type: 'INTEGER',
    },
    is_salary_visible: {
      type: 'BOOLEAN',
      default: true,
    },
    status: {
      type: 'job_status_enum',
      notNull: true,
      default: 'open',
    },
    created_at: {
      type: 'TIMESTAMP',
      default: pgm.func('current_timestamp'),
    },
  });
};

export const down = (pgm) => {
  // 1. Hapus tabel jobs terlebih dahulu
  pgm.dropTable('jobs');

  // 2. Hapus tipe data ENUM setelah tabelnya hilang
  pgm.dropType('job_type_enum');
  pgm.dropType('experience_level_enum');
  pgm.dropType('location_type_enum');
  pgm.dropType('job_status_enum');
};