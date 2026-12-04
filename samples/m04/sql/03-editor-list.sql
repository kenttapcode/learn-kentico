SET NOCOUNT ON;
IF DB_NAME() <> N'CorporateSqlLab' THROW 50001, 'Run in CorporateSqlLab.', 1;
SELECT a.Id, a.Title, c.Name AS Category
FROM dbo.Articles AS a
INNER JOIN dbo.Categories AS c ON a.CategoryId = c.Id
ORDER BY a.Rank DESC, a.Id;
