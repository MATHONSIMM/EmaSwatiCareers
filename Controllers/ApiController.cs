using EmaSwatiCareers.Services;
using Microsoft.AspNetCore.Mvc;

namespace EmaSwatiCareers.Controllers;

/// <summary>Read-only JSON for a future phone app and for the admin totals. Writing comes with the database.</summary>
[ApiController]
[Route("api")]
public class ApiController(SiteStore store) : ControllerBase
{
    [HttpGet("jobs")]
    public IActionResult Jobs(string? words, string? region, string? type, string? category)
    {
        bool Has(string text) => string.IsNullOrWhiteSpace(words) || text.Contains(words, StringComparison.OrdinalIgnoreCase);
        var list = store.Live.Where(j => (region is null || j.Region == region) && (type is null || j.Type == type) && (category is null || j.Category == category)
            && Has($"{j.Title} {j.Summary} {j.Town} {store.Employer(j.Employer)?.Name}")).OrderBy(j => j.PostedAgo).ToList();
        return Ok(new { sample = store.Content.Sample, total = list.Count, jobs = list });
    }

    [HttpGet("jobs/{slug}")]
    public IActionResult Job(string slug) => store.Job(slug) is { } j ? Ok(j) : NotFound();

    [HttpGet("stats")]
    public IActionResult Stats() => Ok(new
    {
        sample = store.Content.Sample,
        liveVacancies = store.Live.Count(),
        employers = store.Content.Employers.Length,
        byRegion = store.Live.GroupBy(j => j.Region).ToDictionary(g => g.Key, g => g.Count()),
        byCategory = store.Live.GroupBy(j => j.Category).ToDictionary(g => g.Key, g => g.Count()),
        byType = store.Live.GroupBy(j => j.Type).ToDictionary(g => g.Key, g => g.Count())
    });
}
