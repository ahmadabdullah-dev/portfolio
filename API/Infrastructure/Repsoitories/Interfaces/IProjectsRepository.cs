namespace API.Infrastructure.Repsoitories.Interfaces;

public interface IProjectsRepository
{
    Task AddAsync(Project project, CancellationToken ct);
    Task<Project?> GetByIdAsync(string id, CancellationToken ct);
    Task<Project?> GetBySlugAsync(string slug, CancellationToken ct);
    Task<PagedList<Project>> GetAllAsync(PaginationParams p, bool? isFeatured, CancellationToken ct);
    void Update(Project project);
    void Remove(Project project);
    Task<int> SaveChangesAsync(CancellationToken ct);
}
