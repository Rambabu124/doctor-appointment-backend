import { getConnection } from 'typeorm';

async function seed() {
  const connection = getConnection();
  await connection.query(`
    INSERT INTO doctors (name, specialization) VALUES
    ('Dr. John Doe', 'Cardiology'),
    ('Dr. Jane Smith', 'Neurology');
  `);
  console.log('Seeding completed.');
}

seed().catch(console.error);
