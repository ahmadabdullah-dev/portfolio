namespace API.Services.Interfaces;

public interface IProjectsService
{
    Task<Result<string>> AddProjectAsync(AddProjectDto dto, CancellationToken ct);
    Task<Result<ProjectDto>> GetProjectByIdAsync(string id, CancellationToken ct);
    Task<Result<ProjectDto>> GetProjectBySlugAsync(string slug, CancellationToken ct);
    Task<Result<PagedList<ProjectDto>>> GetAllProjectsAsync(PaginationParams p, bool? isFeatured, CancellationToken ct);
    Task<Result<string>> UpdateProjectAsync(UpdateProjectDto dto, CancellationToken ct);
    Task<Result<string>> DeleteProjectAsync(string id, CancellationToken ct);
}
