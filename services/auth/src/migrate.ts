import { createUsersTable } from './models/user';
import pool from './config/database';

const runMigrations = async () => {
    try {
        console.log('⏳ Running migrations...');
        await createUsersTable();
        console.log('✅ All migrations completed successfully.');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
};

runMigrations();
