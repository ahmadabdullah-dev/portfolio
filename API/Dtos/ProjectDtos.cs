using System.ComponentModel.DataAnnotations;

namespace API.Dtos;

public class ProjectDto
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Summary { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public string? RepositoryUrl { get; set; }
    public string? LiveUrl { get; set; }
    public List<string> Technologies { get; set; } = [];
    public bool IsFeatured { get; set; }
    public int DisplayOrder { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }
}

public class AddProjectDto
{
    [Required, MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Slug { get; set; } = string.Empty;

    [Required, MaxLength(250)]
    public string Summary { get; set; } = string.Empty;

    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public string? RepositoryUrl { get; set; }
    public string? LiveUrl { get; set; }
    public List<string> Technologies { get; set; } = [];
    public bool IsFeatured { get; set; }
    public int DisplayOrder { get; set; }
}

public class UpdateProjectDto
{
    [Required]
    public string Id { get; set; } = string.Empty;

    [MaxLength(100)]
    public string? Title { get; set; }

    [MaxLength(100)]
    public string? Slug { get; set; }

    [MaxLength(250)]
    public string? Summary { get; set; }

    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public string? RepositoryUrl { get; set; }
    public string? LiveUrl { get; set; }
    public List<string>? Technologies { get; set; }
    public bool? IsFeatured { get; set; }
    public int? DisplayOrder { get; set; }
}
