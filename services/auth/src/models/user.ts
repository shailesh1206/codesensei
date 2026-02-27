import pool from '../config/database';

export interface User {
    id?: string;
    email: string;
    password_hash: string;
    full_name: string;
    role: 'student' | 'admin' | 'mentor';
    created_at?: Date;
    updated_at?: Date;
}

export const createUsersTable = async () => {
    const query = `
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      full_name VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'student',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;
    try {
        await pool.query(query);
        console.log('✅ Users table created successfully');
    } catch (error) {
        console.error('❌ Error creating users table:', error);
    }
};
