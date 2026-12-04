using Microsoft.EntityFrameworkCore;

namespace CorporateMvc.Data;

public sealed class StoredCategory
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
}

public sealed class StoredArticle
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public bool Published { get; set; }
    public int Rank { get; set; }
    public int CategoryId { get; set; }
    public StoredCategory Category { get; set; } = null!;
}

public sealed class CorporateContext(DbContextOptions<CorporateContext> options) : DbContext(options)
{
    public DbSet<StoredArticle> Articles => Set<StoredArticle>();
    public DbSet<StoredCategory> Categories => Set<StoredCategory>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        var categories = model.Entity<StoredCategory>();
        categories.Property(row => row.Id).ValueGeneratedNever();
        categories.Property(row => row.Name).HasMaxLength(80).IsRequired();
        categories.HasData(
            new StoredCategory { Id = 1, Name = "Web" },
            new StoredCategory { Id = 2, Name = "CMS" },
            new StoredCategory { Id = 3, Name = "News" });

        var articles = model.Entity<StoredArticle>();
        articles.Property(row => row.Id).ValueGeneratedNever();
        articles.Property(row => row.Title).HasMaxLength(120).IsRequired();
        articles.HasOne(row => row.Category).WithMany().HasForeignKey(row => row.CategoryId)
            .OnDelete(DeleteBehavior.Restrict);
        articles.HasData(
            new StoredArticle { Id = 3, Title = "Routing", Published = true, Rank = 10, CategoryId = 1 },
            new StoredArticle { Id = 2, Title = "Preview", Published = false, Rank = 99, CategoryId = 2 },
            new StoredArticle { Id = 1, Title = "Razor", Published = true, Rank = 10, CategoryId = 1 });
    }
}
