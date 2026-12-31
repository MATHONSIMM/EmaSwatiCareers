namespace EmaSwatiCareers.Models;

public record Employer(string Slug, string Name, string Sector, string Town, string Region, string About, bool Verified);

public record Vacancy(string Slug, string Title, string Employer, string Type, string Category, string Town, string Region,
    int PostedAgo, int ClosesIn, string? Salary, string Experience, string Education, string Summary,
    string[] Duties, string[] Requirements, string[] Benefits, string Route)
{
    // Sample vacancies store days, so the demo never looks out of date. Real records will store dates.
    public DateOnly Posted => DateOnly.FromDateTime(DateTime.Today.AddDays(-PostedAgo));
    public DateOnly Closes => DateOnly.FromDateTime(DateTime.Today.AddDays(ClosesIn));
}

public record ArticleSection(string H, string[]? P, string[]? List);
public record Article(string Slug, string Title, string Category, string Intro, ArticleSection[] Sections);
public record SiteContent(bool Sample, Employer[] Employers, Vacancy[] Jobs, Article[] Articles);

/// <summary>What the page view needs: search engine tags plus plain HTML shown before React starts.</summary>
public record PageModel(string Title, string Description, string Path, string Heading, string Intro,
    IReadOnlyList<(string Text, string Url)> Links, IReadOnlyList<string> Points, bool Index = true, string? JsonLd = null);
