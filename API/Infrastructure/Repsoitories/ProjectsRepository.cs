using API.Infrastructure.Repsoitories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace API.Infrastructure.Repsoitories;

public class ProjectsRepository(ApplicationDbContext context) : IProjectsRepository
{
    public async Task AddAsync(Project project, CancellationToken ct)
        => await context.Projects.AddAsync(project, ct);

    public Task<Project?> GetByIdAsync(string id, CancellationToken ct)
        => context.Projects.FirstOrDefaultAsync(p => p.Id == id, ct);

    public Task<Project?> GetBySlugAsync(string slug, CancellationToken ct)
        => context.Projects.AsNoTracking().FirstOrDefaultAsync(p => p.Slug == slug, ct);

    public Task<PagedList<Project>> GetAllAsync(PaginationParams p, bool? isFeatured, CancellationToken ct)
    {
        IQueryable<Project> query = context.Projects.AsNoTracking();

        if (isFeatured.HasValue)
            query = query.Where(x => x.IsFeatured == isFeatured.Value);

        query = query.OrderBy(x => x.DisplayOrder).ThenByDescending(x => x.CreatedAt);

        return PagedList<Project>.CreateAsync(query, p.Page, p.PageSize, ct);
    }

    public void Update(Project project) => context.Projects.Update(project);

    public void Remove(Project project) => context.Projects.Remove(project);

    public Task<int> SaveChangesAsync(CancellationToken ct) => context.SaveChangesAsync(ct);
}
