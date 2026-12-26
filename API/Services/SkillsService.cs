namespace API.Services;

public class SkillsService : ISkillsService
{
    private readonly ISkillsRepository _skillsRepository;
    private readonly ILogger<SkillsService> _logger;

    public SkillsService(ISkillsRepository skillsRepository, ILogger<SkillsService> logger)
    {
        _skillsRepository = skillsRepository;
        _logger = logger;
    }

    public async Task<Result<string>> AddSkillAsync(SkillDto dto, CancellationToken ct)
    {
        _logger.LogInformation("Adding skill. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);

        var entity = new Skill()
        {
            Name = dto.Name,
            Category = dto.Category,
        };

        try
        {
            await _skillsRepository.AddAsync(entity, ct);
            await _skillsRepository.SaveChangesAsync(ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex,"Failed to add skill. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);
            return Result<string>.Failure("An error occurred while adding the skill.", 500);
        }

        _logger.LogInformation(
            "Skill added. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);
        return Result<string>.Success("Skill added successfully.");
    }

    public async Task<Result<string>> DeleteSkillAsync(SkillDto dto, CancellationToken ct)
    {
        _logger.LogInformation("Deleting skill. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);

        var skill = await _skillsRepository.GetSkillByNameAndCategoryAsync(dto.Name, dto.Category, ct);

        if (skill == null)
        {
            _logger.LogWarning(
                "Skill to delete not found. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);
            return Result<string>.Failure("Skill not found.", 404);
        }

        try
        {
            await _skillsRepository.DeleteSkillByNameAndCategoryAsync(skill, ct);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to delete skill. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);
            return Result<string>.Failure("An error occurred while deleting the skill.", 500);
        }

        _logger.LogInformation("Skill deleted. Name {SkillName}, Category {SkillCategory}", dto.Name, dto.Category);
        return Result<string>.Success("Skill deleted successfully.");
    }

    public async Task<Result<List<SkillDto>>> GetAllSkillsAsync(CancellationToken ct)
    {
        _logger.LogInformation("Fetching all skills");

        var skills = await _skillsRepository.GetAllSkillsAsync(ct);

        var dtos = skills
            .Select(s => new SkillDto(s.Category, s.Name))
            .OrderBy(s => s.Category)
            .ThenBy(s => s.Name)
            .ToList();

        _logger.LogInformation("Fetched {SkillCount} skills", dtos.Count);

        return Result<List<SkillDto>>.Success(dtos);
    }
}