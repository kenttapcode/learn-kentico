SET NOCOUNT ON;
IF DB_ID(N'CorporateSqlLab') IS NULL EXEC(N'CREATE DATABASE CorporateSqlLab');
IF DB_ID(N'CorporateMvcLab') IS NULL EXEC(N'CREATE DATABASE CorporateMvcLab');
SELECT name FROM sys.databases
WHERE name IN (N'CorporateSqlLab', N'CorporateMvcLab')
ORDER BY name;
