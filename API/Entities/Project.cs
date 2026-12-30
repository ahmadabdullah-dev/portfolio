namespace API.Entities;

using System.ComponentModel.DataAnnotations;

public class Project : BaseEntity
{
    [Required, MaxLength(100)]
    public string Title { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Slug { get; set; } = string.Empty;   // for URLs: /projects/my-app

    [Required, MaxLength(250)]
    public string Summary { get; set; } = string.Empty; // card text

    public string? Description { get; set; }            // detail page
    public string? ImageUrl { get; set; }
    public string? ImagePublicId { get; set; }
    public string? RepositoryUrl { get; set; }
    public string? LiveUrl { get; set; }

    public List<string> Technologies { get; set; } = [];

    public bool IsFeatured { get; set; }
    public int DisplayOrder { get; set; }

}