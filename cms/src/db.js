import mysql from 'mysql2/promise';
import { config } from './config.js';
import { seedDatabase } from './seed.js';

export const pool = mysql.createPool({
  host: config.mysql.host,
  port: config.mysql.port,
  database: config.mysql.database,
  user: config.mysql.user,
  password: config.mysql.password,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: false,
  allowPublicKeyRetrieval: true,
});

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS site_meta (
    id INT PRIMARY KEY DEFAULT 1,
    brand VARCHAR(100) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(150) NOT NULL,
    year_label VARCHAR(100) NOT NULL,
    location_badge VARCHAR(200) NOT NULL,
    email VARCHAR(150) NOT NULL,
    github_url VARCHAR(255) NOT NULL,
    linkedin_url VARCHAR(255) NOT NULL,
    cv_nav_href VARCHAR(255) NOT NULL,
    cv_footer_href VARCHAR(255) NOT NULL,
    portrait_url VARCHAR(500) NOT NULL,
    copyright VARCHAR(200) NOT NULL,
    tagline VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS impact_metrics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    value VARCHAR(50) NOT NULL,
    label VARCHAR(255) NOT NULL,
    dot_class VARCHAR(80) NOT NULL DEFAULT 'bg-sky-blue',
    mobile_right_border TINYINT(1) NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS approach_steps (
    id INT AUTO_INCREMENT PRIMARY KEY,
    number VARCHAR(20) NOT NULL,
    number_class VARCHAR(80) NOT NULL DEFAULT 'text-sky-blue-deep',
    icon VARCHAR(80) NOT NULL DEFAULT 'analytics',
    icon_wrap_class VARCHAR(120) NOT NULL DEFAULT 'bg-sky-pill text-sky-blue-deep',
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS flagship_projects (
    id VARCHAR(100) PRIMARY KEY,
    category VARCHAR(60) NOT NULL,
    diagram_key VARCHAR(60) NOT NULL DEFAULT 'terraform',
    diagram_bg_class VARCHAR(80) NOT NULL DEFAULT 'bg-cloud-tint',
    image_url VARCHAR(500) DEFAULT '',
    domain_label VARCHAR(150) NOT NULL,
    accent_text_class VARCHAR(80) NOT NULL DEFAULT 'text-sky-blue-deep',
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    tags_json JSON NOT NULL,
    cta_label VARCHAR(120) NOT NULL,
    cta_href VARCHAR(255) NOT NULL,
    external TINYINT(1) NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS project_archive (
    id INT AUTO_INCREMENT PRIMARY KEY,
    year VARCHAR(20) NOT NULL,
    name VARCHAR(200) NOT NULL,
    domain VARCHAR(100) NOT NULL,
    stack VARCHAR(255) NOT NULL,
    ref_label VARCHAR(120) NOT NULL,
    ref_href VARCHAR(255) NOT NULL,
    external TINYINT(1) NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS toolkit_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    items TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS experience_meta (
    id INT PRIMARY KEY DEFAULT 1,
    period VARCHAR(100) NOT NULL,
    organization VARCHAR(200) NOT NULL
  )`,

  `CREATE TABLE IF NOT EXISTS experience_roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS education_credentials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    period VARCHAR(100) NOT NULL,
    period_class VARCHAR(80) NOT NULL DEFAULT 'text-sky-blue-deep',
    border_accent_class VARCHAR(80) NOT NULL DEFAULT 'border-l-sky-blue',
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS featured_competitions (
    id VARCHAR(100) PRIMARY KEY,
    badge VARCHAR(150) NOT NULL,
    accent_text_class VARCHAR(80) NOT NULL DEFAULT 'text-deep-slate',
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    captions_json JSON NOT NULL,
    slide_images_json JSON NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS more_competitions (
    id VARCHAR(100) PRIMARY KEY,
    year VARCHAR(20) NOT NULL,
    title VARCHAR(200) NOT NULL,
    subtitle VARCHAR(255) NOT NULL,
    extra TINYINT(1) NOT NULL DEFAULT 0,
    eyebrow VARCHAR(200) NOT NULL,
    slides_json JSON NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  )`,

  `CREATE TABLE IF NOT EXISTS media_assets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    object_key VARCHAR(255) NOT NULL UNIQUE,
    original_name VARCHAR(255) NOT NULL,
    content_type VARCHAR(120) NOT NULL,
    size_bytes INT NOT NULL DEFAULT 0,
    url VARCHAR(500) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
];

export async function initDatabase() {
  for (let attempt = 1; attempt <= 15; attempt++) {
    try {
      await pool.query('SELECT 1');
      break;
    } catch (err) {
      if (attempt === 15) throw err;
      console.log(`Waiting for MySQL (${attempt}/15)...`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  for (const statement of SCHEMA_STATEMENTS) {
    await pool.query(statement);
  }

  await seedDatabase(pool, config.minio.publicUrl);
  console.log('MySQL schema ready and seeded.');
}
