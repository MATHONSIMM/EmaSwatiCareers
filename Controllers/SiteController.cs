using System.Text.Json;
using EmaSwatiCareers.Models;
using EmaSwatiCareers.Services;
using Microsoft.AspNetCore.Mvc;

namespace EmaSwatiCareers.Controllers;

/// <summary>Public and portal pages. Each action supplies the title, description and plain content for search engines; React draws the page.</summary>
public class SiteController(SiteStore store, IConfiguration config) : Controller
{
    private static readonly List<(string, string)> None = [];

    private ViewResult Show(string title, string description, string heading, string intro,
        IEnumerable<(string, string)>? links = null, IEnumerable<string>? points = null, bool index = true, object? jsonLd = null) =>
        View("Page", new PageModel(title, description, Request.Path, heading, intro, links?.ToList() ?? None, points?.ToList() ?? [], index,
            jsonLd is null ? null : JsonSerializer.Serialize(jsonLd)));

    private IEnumerable<(string, string)> JobLinks(IEnumerable<Vacancy> jobs) =>
        jobs.Select(j => ($"{j.Title}, {store.Employer(j.Employer)?.Name}, {j.Town}", $"/jobs/{j.Slug}"));

    [HttpGet("/")]
    public IActionResult Home() => Show("EmaSwati Careers: jobs and career advice in Eswatini",
        "Find jobs, internships and graduate programmes in Eswatini. Build a free CV, switch careers and get practical advice on applications and interviews.",
        "Discover Your Next Opportunity", "Search, apply and grow your career in Eswatini.", JobLinks(store.Live.OrderBy(j => j.PostedAgo).Take(5)),
        jsonLd: new Dictionary<string, object> { ["@context"] = "https://schema.org", ["@type"] = "WebSite", ["name"] = "EmaSwati Careers", ["url"] = config["Site:BaseUrl"] ?? "" });

    [HttpGet("/jobs")]
    [HttpGet("/jobs/type/{type}")]
    public IActionResult Jobs(string? type)
    {
        var name = type is null ? null : store.Content.Jobs.Select(j => j.Type).FirstOrDefault(t => t.ToLowerInvariant().Replace(' ', '-') == type);
        var jobs = store.Live.Where(j => name is null || j.Type == name);
        return Show(name is null ? "Find jobs in Eswatini | EmaSwati Careers" : $"{name} vacancies in Eswatini | EmaSwati Careers",
            "Search current vacancies in Hhohho, Manzini, Lubombo and Shiselweni by job type, category, experience and closing date.",
            name is null ? "Find Jobs" : $"{name} vacancies", "Explore the latest vacancies across Eswatini.", JobLinks(jobs));
    }

    [HttpGet("/jobs/{slug}")]
    public IActionResult Job(string slug)
    {
        var j = store.Job(slug);
        // Vacancies posted in the preview live in the browser only, so React still gets a chance to show them.
        if (j is null) return Show("Vacancy | EmaSwati Careers", "Vacancy details.", "Vacancy", "Loading this vacancy.", index: false);
        var e = store.Employer(j.Employer)!;
        // JobPosting data is only published for real vacancies. Google does not allow it on samples.
        object? ld = store.Content.Sample ? null : new Dictionary<string, object>
        {
            ["@context"] = "https://schema.org", ["@type"] = "JobPosting", ["title"] = j.Title,
            ["description"] = j.Summary + " " + string.Join(". ", j.Duties.Concat(j.Requirements)),
            ["datePosted"] = j.Posted.ToString("yyyy-MM-dd"), ["validThrough"] = j.Closes.ToString("yyyy-MM-dd"),
            ["hiringOrganization"] = new Dictionary<string, object> { ["@type"] = "Organization", ["name"] = e.Name },
            ["jobLocation"] = new Dictionary<string, object> { ["@type"] = "Place", ["address"] = new Dictionary<string, object> { ["@type"] = "PostalAddress", ["addressLocality"] = j.Town, ["addressRegion"] = j.Region, ["addressCountry"] = "SZ" } }
        };
        return Show($"{j.Title} at {e.Name}, {j.Town} | EmaSwati Careers", $"{j.Summary} {j.Type} in {j.Town}, {j.Region}. Closes {j.Closes:d MMM yyyy}.",
            j.Title, $"{e.Name}, {j.Town}. {j.Type}. Closes {j.Closes:d MMM yyyy}. {j.Summary}", points: j.Duties.Concat(j.Requirements), index: !store.Content.Sample, jsonLd: ld);
    }

    [HttpGet("/companies")]
    public IActionResult Companies() => Show("Companies hiring in Eswatini | EmaSwati Careers", "See verified employers in Eswatini, what they do, where they work and which vacancies they have open.",
        "Companies", "See who is hiring and where they work.", store.Content.Employers.Select(e => (e.Name, $"/companies/{e.Slug}")));

    [HttpGet("/companies/{slug}")]
    public IActionResult Company(string slug) => store.Employer(slug) is { } e
        ? Show($"{e.Name}, {e.Town} | EmaSwati Careers", $"{e.About} See open vacancies.", e.Name, e.About, JobLinks(store.Live.Where(j => j.Employer == slug)), index: !store.Content.Sample) : Missing();

    [HttpGet("/career-centre")]
    public IActionResult Centre() => Show("Career guides for Eswatini | EmaSwati Careers", "Practical guides on CVs, interviews, choosing or switching careers, scholarships and where to study in Eswatini.",
        "Career Resources", "Tips, tools and advice to help you succeed.", store.Content.Articles.Select(a => (a.Title, $"/career-centre/{a.Slug}")));

    [HttpGet("/career-centre/{slug}")]
    public IActionResult Article(string slug) => store.Content.Articles.FirstOrDefault(a => a.Slug == slug) is { } a
        ? Show($"{a.Title} | EmaSwati Careers", a.Intro, a.Title, a.Intro, points: a.Sections.SelectMany(s => (s.P ?? []).Concat(s.List ?? []))) : Missing();

    [HttpGet("/career-switch")]
    public IActionResult Switch() => Show("Switch careers in Eswatini | EmaSwati Careers", "Pick the work you do now and see which jobs use the same skills, why they fit and what you would need to add.", "Switch Careers", "Your experience counts for more than you think.");

    [HttpGet("/cv-builder")]
    public IActionResult Cv() => Show("Free CV builder | EmaSwati Careers", "Make a clean, professional CV in minutes. Free, no account needed, and saved only on your own device.", "CV Builder", "Create a professional CV in minutes.");

    [HttpGet("/about")]
    public IActionResult About() => Show("About us | EmaSwati Careers", "EmaSwati Careers makes work and study opportunities easier to find in Eswatini. Operated by M-Tech Business Solutions.", "About EmaSwati Careers", "Our mission, vision and values.");
    [HttpGet("/contact")]
    public IActionResult Contact() => Show("Contact us | EmaSwati Careers", "Ask a question, report a problem or talk to us about advertising a vacancy.", "Contact Us", "We'd love to hear from you.");
    [HttpGet("/help")]
    public IActionResult Help() => Show("Help | EmaSwati Careers", "Answers about applying, accounts, employer checks, privacy and posting a vacancy.", "Help", "Quick answers to common questions.");
    [HttpGet("/privacy")]
    public IActionResult Privacy() => Show("Privacy notice | EmaSwati Careers", "What we collect, why, who sees it and your rights.", "Privacy Notice", "Draft for legal review before launch.", index: false);
    [HttpGet("/terms")]
    public IActionResult Terms() => Show("Terms of use | EmaSwati Careers", "The rules for using EmaSwati Careers.", "Terms of Use", "Draft for legal review before launch.", index: false);

    // Portals. Add [Authorize(Roles = "...")] here when real sign-in is connected.
    [HttpGet("/login"), HttpGet("/register")]
    [HttpGet("/dashboard/{tab?}"), HttpGet("/employer/{tab?}"), HttpGet("/admin/{tab?}")]
    public IActionResult Portal() => Show("My account | EmaSwati Careers", "Sign in to EmaSwati Careers.", "EmaSwati Careers", "Opening your account.", index: false);

    [HttpGet("/sitemap.xml")]
    public IActionResult Sitemap()
    {
        var b = (config["Site:BaseUrl"] ?? "").TrimEnd('/');
        var urls = new[] { "/", "/jobs", "/companies", "/career-centre", "/career-switch", "/cv-builder", "/about", "/contact", "/help" }
            .Concat(store.Content.Articles.Select(a => "/career-centre/" + a.Slug));
        if (!store.Content.Sample) urls = urls.Concat(store.Live.Select(j => "/jobs/" + j.Slug));
        return Content("<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">" + string.Concat(urls.Select(u => $"<url><loc>{b}{u}</loc></url>")) + "</urlset>", "application/xml");
    }

    [Route("/not-found")]
    public IActionResult Missing() { Response.StatusCode = 404; return Show("Page not found | EmaSwati Careers", "This page is not available.", "Page not found", "It may have closed or moved.", [("Find jobs", "/jobs")], index: false); }
}
