SET NOCOUNT ON;
SET XACT_ABORT ON;
IF DB_NAME() <> N'CorporateSqlLab' THROW 50001, 'Run in CorporateSqlLab.', 1;
IF OBJECT_ID(N'dbo.Articles', N'U') IS NOT NULL OR OBJECT_ID(N'dbo.Categories', N'U') IS NOT NULL
    THROW 50002, 'Use a fresh CorporateSqlLab. Existing tables were preserved.', 1;
BEGIN TRANSACTION;
CREATE TABLE dbo.Categories
(
    Id int NOT NULL PRIMARY KEY,
    Name nvarchar(80) NOT NULL
);
CREATE TABLE dbo.Articles
(
    Id int NOT NULL PRIMARY KEY,
    Title nvarchar(120) NOT NULL,
    Published bit NOT NULL,
    Rank int NOT NULL,
    CategoryId int NOT NULL REFERENCES dbo.Categories(Id)
);
INSERT dbo.Categories (Id, Name) VALUES (1, N'Web'), (2, N'CMS'), (3, N'News');
INSERT dbo.Articles (Id, Title, Published, Rank, CategoryId)
VALUES (3, N'Routing', 1, 10, 1), (2, N'Preview', 0, 99, 2), (1, N'Razor', 1, 10, 1);
COMMIT TRANSACTION;
