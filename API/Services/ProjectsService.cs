namespace API.Services;

public class ProjectsService : IProjectsService
{
    private readonly IProjectsRepository _projectsRepository;
    private readonly ILogger<ProjectsService> _logger;

    public ProjectsService(
        IProjectsRepository projectsRepository,
        ILogger<ProjectsService> logger)
    {
        _projectsRepository = projectsRepository;
        _logger = logger;
    }

    public async Task<Result<string>> AddProjectAsync(AddProjectDto dto, CancellationToken ct)
    {
        var slug = dto.Slug.Trim();
        _logger.LogInformation("Adding project. Slug {Slug}", slug);

        var existing = await _projectsRepository.GetBySlugAsync(slug, ct);
        if (existing is not null)
        {
            _logger.LogWarning("Project not added: duplicate slug. Slug {Slug}", slug);
            return Result<string>.Failure("A project with this slug already exists.", 409);
        }

        var project = new Project
        {
            Title = dto.Title.Trim(),
            Slug = slug,
            Summary = dto.Summary.Trim(),
            Description = dto.Description,
            ImageUrl = dto.ImageUrl,
            RepositoryUrl = dto.RepositoryUrl,
            LiveUrl = dto.LiveUrl,
            Technologies = [.. dto.Technologies],
            IsFeatured = dto.IsFeatured,
            DisplayOrder = dto.DisplayOrder
        };

        try
        {
            await _projectsRepository.AddAsync(project, ct);
            await _projectsRepository.SaveChangesAsync(ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to save project. Slug {Slug}", slug);
            return Result<string>.Failure("An error occurred while adding the project.", 500);
        }

        _logger.LogInformation("Project added. ProjectId {ProjectId}, Slug {Slug}", project.Id, project.Slug);
        return Result<string>.Success("Project added successfully.");
    }

    public async Task<Result<ProjectDto>> GetProjectByIdAsync(string id, CancellationToken ct)
    {
        _logger.LogInformation("Fetching project. ProjectId {ProjectId}", id);

        var project = await _projectsRepository.GetByIdAsync(id, ct);

        if (project is null)
        {
            _logger.LogWarning("Project not found. ProjectId {ProjectId}", id);
            return Result<ProjectDto>.Failure("Project not found", 404);
        }

        return Result<ProjectDto>.Success(MapToDto(project));
    }

    public async Task<Result<ProjectDto>> GetProjectBySlugAsync(string slug, CancellationToken ct)
    {
        _logger.LogInformation("Fetching project. Slug {Slug}", slug);

        var project = await _projectsRepository.GetBySlugAsync(slug, ct);

        if (project is null)
        {
            _logger.LogWarning("Project not found. Slug {Slug}", slug);
            return Result<ProjectDto>.Failure("Project not found", 404);
        }

        return Result<ProjectDto>.Success(MapToDto(project));
    }

    public async Task<Result<PagedList<ProjectDto>>> GetAllProjectsAsync(PaginationParams p, bool? isFeatured, CancellationToken ct)
    {
        _logger.LogInformation(
            "Fetching projects. Page {Page}, PageSize {PageSize}, IsFeatured {IsFeatured}",
            p.Page, p.PageSize, isFeatured);

        var projects = await _projectsRepository.GetAllAsync(p, isFeatured, ct);

        var dtos = new PagedList<ProjectDto>
        {
            Items = projects.Items.Select(MapToDto).ToList(),
            CurrentPage = projects.CurrentPage,
            TotalCount = projects.TotalCount,
            TotalPages = projects.TotalPages
        };

        _logger.LogInformation(
            "Fetched {ItemCount} projects (page {CurrentPage} of {TotalPages}, total {TotalCount})",
            dtos.Items.Count, dtos.CurrentPage, dtos.TotalPages, dtos.TotalCount);

        return Result<PagedList<ProjectDto>>.Success(dtos);
    }

    public async Task<Result<string>> UpdateProjectAsync(UpdateProjectDto dto, CancellationToken ct)
    {
        _logger.LogInformation("Updating project. ProjectId {ProjectId}", dto.Id);

        var project = await _projectsRepository.GetByIdAsync(dto.Id, ct);

        if (project is null)
        {
            _logger.LogWarning("Project to update not found. ProjectId {ProjectId}", dto.Id);
            return Result<string>.Failure("Project not found", 404);
        }

        if (dto.Slug is not null)
        {
            var newSlug = dto.Slug.Trim();
            if (newSlug.Length == 0)
                return Result<string>.Failure("Slug cannot be empty.", 400);

            if (!string.Equals(newSlug, project.Slug, StringComparison.Ordinal))
            {
                var existing = await _projectsRepository.GetBySlugAsync(newSlug, ct);
                if (existing is not null && existing.Id != project.Id)
                {
                    _logger.LogWarning("Project not updated: duplicate slug. ProjectId {ProjectId}, Slug {Slug}", dto.Id, newSlug);
                    return Result<string>.Failure("A project with this slug already exists.", 409);
                }

                project.Slug = newSlug;
            }
        }

        if (dto.Title is not null)
        {
            var newTitle = dto.Title.Trim();
            if (newTitle.Length == 0)
                return Result<string>.Failure("Title cannot be empty.", 400);

            project.Title = newTitle;
        }

        if (dto.Summary is not null)
        {
            var newSummary = dto.Summary.Trim();
            if (newSummary.Length == 0)
                return Result<string>.Failure("Summary cannot be empty.", 400);

            project.Summary = newSummary;
        }

        project.Description = dto.Description ?? project.Description;
        project.ImageUrl = dto.ImageUrl ?? project.ImageUrl;
        project.RepositoryUrl = dto.RepositoryUrl ?? project.RepositoryUrl;
        project.LiveUrl = dto.LiveUrl ?? project.LiveUrl;

        if (dto.Technologies is not null)
            project.Technologies = [.. dto.Technologies];

        if (dto.IsFeatured.HasValue)
            project.IsFeatured = dto.IsFeatured.Value;

        if (dto.DisplayOrder.HasValue)
            project.DisplayOrder = dto.DisplayOrder.Value;

        project.UpdatedAt = DateTime.UtcNow;

        try
        {
            _projectsRepository.Update(project);
            await _projectsRepository.SaveChangesAsync(ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to update project. ProjectId {ProjectId}", dto.Id);
            return Result<string>.Failure("An error occurred while updating the project.", 500);
        }

        _logger.LogInformation("Project updated. ProjectId {ProjectId}", dto.Id);
        return Result<string>.Success("Project updated successfully.");
    }

    public async Task<Result<string>> DeleteProjectAsync(string id, CancellationToken ct)
    {
        _logger.LogInformation("Deleting project. ProjectId {ProjectId}", id);

        var project = await _projectsRepository.GetByIdAsync(id, ct);

        if (project is null)
        {
            _logger.LogWarning("Project to delete not found. ProjectId {ProjectId}", id);
            return Result<string>.Failure("Project not found", 404);
        }

        try
        {
            _projectsRepository.Remove(project);
            await _projectsRepository.SaveChangesAsync(ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to delete project. ProjectId {ProjectId}", id);
            return Result<string>.Failure("An error occurred while deleting the project.", 500);
        }

        _logger.LogInformation("Project deleted. ProjectId {ProjectId}", id);
        return Result<string>.Success("Project deleted successfully.");
    }

    private static ProjectDto MapToDto(Project project) => new()
    {
        Id = project.Id,
        Title = project.Title,
        Slug = project.Slug,
        Summary = project.Summary,
        Description = project.Description,
        ImageUrl = project.ImageUrl,
        RepositoryUrl = project.RepositoryUrl,
        LiveUrl = project.LiveUrl,
        Technologies = [.. project.Technologies],
        IsFeatured = project.IsFeatured,
        DisplayOrder = project.DisplayOrder,
        CreatedAt = project.CreatedAt,
        UpdatedAt = project.UpdatedAt
    };
}
