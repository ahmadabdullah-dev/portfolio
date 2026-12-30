using Microsoft.EntityFrameworkCore;

namespace API.Infrastructure.Repositories;

public class ProjectsRepository : IProjectsRepository
{
    private readonly ApplicationDbContext _context;

    public ProjectsRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task AddAsync(Project project, CancellationToken ct)
    {
        await _context.Projects.AddAsync(project, ct);
    }

    public async Task<Project?> GetByIdAsync(string id, CancellationToken ct)
    {
        return await _context.Projects.FirstOrDefaultAsync(p => p.Id == id, ct);
    }

    public async Task<Project?> GetBySlugAsync(string slug, CancellationToken ct)
    {
        return await _context.Projects
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Slug == slug, ct);
    }

    public async Task<PagedList<Project>> GetAllAsync(PaginationParams p, bool? isFeatured, CancellationToken ct)
    {
        IQueryable<Project> query = _context.Projects.AsNoTracking();

        if (isFeatured.HasValue)
            query = query.Where(x => x.IsFeatured == isFeatured.Value);

        query = query
            .OrderBy(x => x.DisplayOrder)
            .ThenByDescending(x => x.CreatedAt);

        return await PagedList<Project>.CreateAsync(query, p.Page, p.PageSize, ct);
    }

    public void Update(Project project)
    {
        _context.Projects.Update(project);
    }

    public void Remove(Project project)
    {
        _context.Projects.Remove(project);
    }

    public async Task<int> SaveChangesAsync(CancellationToken ct)
    {
        return await _context.SaveChangesAsync(ct);
    }
}
