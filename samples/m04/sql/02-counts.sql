SET NOCOUNT ON;
IF DB_NAME() <> N'CorporateSqlLab' THROW 50001, 'Run in CorporateSqlLab.', 1;
SELECT c.Name AS Category, COUNT(a.Id) AS PublicArticles
FROM dbo.Categories AS c
LEFT JOIN dbo.Articles AS a ON a.CategoryId = c.Id AND a.Published = 1
GROUP BY c.Id, c.Name
ORDER BY c.Id;
