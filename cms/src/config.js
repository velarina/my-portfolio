export const config = {
  port: Number(process.env.PORT || 4000),
  mysql: {
    host: process.env.MYSQL_HOST || 'localhost',
    port: Number(process.env.MYSQL_PORT || 3306),
    database: process.env.MYSQL_DATABASE || 'portfolio_cms',
    user: process.env.MYSQL_USER || 'portfolio_user',
    password: process.env.MYSQL_PASSWORD || 'change_me_db_password',
  },
  minio: {
    endpoint: process.env.MINIO_ENDPOINT || 'http://localhost:9000',
    bucket: process.env.MINIO_BUCKET || 'portfolio-media',
    accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
    secretKey: process.env.MINIO_SECRET_KEY || 'change_me_minio_password',
    publicUrl: (process.env.MINIO_PUBLIC_URL || 'http://localhost:8080/media').replace(/\/$/, ''),
  },
  auth: {
    adminEmail: process.env.CMS_ADMIN_EMAIL || 'admin@velarina.local',
    adminPassword: process.env.CMS_ADMIN_PASSWORD || 'change_me_admin_password',
    jwtSecret: process.env.CMS_JWT_SECRET || 'change_me_to_a_long_random_secret_string',
  },
};
