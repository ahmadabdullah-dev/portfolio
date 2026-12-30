using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class ProjectsController : BaseApiController
{
    private readonly IProjectsService _projectsService;

    public ProjectsController(IProjectsService projectsService)
    {
        _projectsService = projectsService;
    }

    //[Authorize]
    [HttpPost("add")]
    public async Task<IActionResult> AddProject([FromForm] AddProjectDto dto, CancellationToken ct)
    {
        var result = await _projectsService.AddProjectAsync(dto, ct);
        return HandleResult(result);
    }

    [HttpGet("get-all")]
    public async Task<IActionResult> GetAllProjects(
        [FromQuery] PaginationParams p,
        [FromQuery] bool? isFeatured,
        CancellationToken ct)
    {
        var result = await _projectsService.GetAllProjectsAsync(p, isFeatured, ct);
        return HandleResult(result);
    }

    [HttpGet("get-by-id/{id}")]
    public async Task<IActionResult> GetProjectById(string id, CancellationToken ct)
    {
        var result = await _projectsService.GetProjectByIdAsync(id, ct);
        return HandleResult(result);
    }

    [HttpGet("get-by-slug/{slug}")]
    public async Task<IActionResult> GetProjectBySlug(string slug, CancellationToken ct)
    {
        var result = await _projectsService.GetProjectBySlugAsync(slug, ct);
        return HandleResult(result);
    }

    //[Authorize]
    [HttpPut("update")]
    public async Task<IActionResult> UpdateProject([FromForm] UpdateProjectDto dto, CancellationToken ct)
    {
        var result = await _projectsService.UpdateProjectAsync(dto, ct);
        return HandleResult(result);
    }

    //[Authorize]
    [HttpDelete("delete/{id}")]
    public async Task<IActionResult> DeleteProject(string id, CancellationToken ct)
    {
        var result = await _projectsService.DeleteProjectAsync(id, ct);
        return HandleResult(result);
    }
}
