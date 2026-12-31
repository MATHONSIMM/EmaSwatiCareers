using System.Text.Json;
using EmaSwatiCareers.Models;

namespace EmaSwatiCareers.Services;

/// <summary>Reads Data/site.json. Replace this class with a database version later; the controllers stay the same.</summary>
public class SiteStore
{
    public SiteContent Content { get; }
    public string Json { get; }

    public SiteStore(IWebHostEnvironment env)
    {
        var raw = File.ReadAllText(Path.Combine(env.ContentRootPath, "Data", "site.json"));
        Content = JsonSerializer.Deserialize<SiteContent>(raw, JsonSerializerOptions.Web)!;
        // The default encoder escapes < and >, so this is safe inside a script tag.
        Json = JsonSerializer.Serialize(JsonDocument.Parse(raw).RootElement);
    }

    public IEnumerable<Vacancy> Live => Content.Jobs.Where(j => j.ClosesIn >= 0);
    public Vacancy? Job(string slug) => Live.FirstOrDefault(j => j.Slug == slug);
    public Employer? Employer(string slug) => Content.Employers.FirstOrDefault(e => e.Slug == slug);
}
