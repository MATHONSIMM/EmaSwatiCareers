# EmaSwati Careers

Careers website for Eswatini. ASP.NET Core 10 MVC with a React front end. Operated by M-Tech Business Solutions.

## Run it

1. Install the .NET 10 SDK.
2. Open `EmaSwatiCareers.csproj` in Visual Studio and press F5, or run `dotnet run`.
3. Go to http://localhost:5200

The React files are already built, so Node.js is only needed when you change the front end.

## Change the front end

```
cd ClientApp
npm install
npm run build
```

`npm run watch` rebuilds while you work. The build also writes `preview/`, the static copy that GitHub Pages shows.

## GitHub Pages

Every push to `main` builds the front end and deploys the static demo (`.github/workflows/pages.yml`). In the repository, Settings > Pages > Source must be set to **GitHub Actions**. Pages cannot run .NET, so the demo has no server or database. It is hidden from Google until real content goes in.

## Where things are

| Folder | What it holds |
|---|---|
| `Controllers/SiteController.cs` | Every page address, with its title and description for Google |
| `Controllers/ApiController.cs` | `/api/jobs`, `/api/jobs/{slug}`, `/api/stats` for a future phone app |
| `Services/SiteStore.cs` | Reads the data. Swap this for a database later |
| `Data/site.json` | Sample vacancies and employers, career guides, regions and categories |
| `ClientApp/src` | React pages: `public.jsx`, `portal.jsx`, `cv.jsx`, styles in `site.css` |
| `wwwroot/img` | Logo, icons and photo |

## Installable app

`wwwroot/manifest.webmanifest` sets the app name, colours and icons (`wwwroot/img/app-*.png`). `wwwroot/sw.js` lets the installed app open offline. Installing needs HTTPS or localhost.

## Not connected yet

- **Sign-in is a demo.** Anyone can open the staff area. The demo holds no real records, so that is safe there. Do not add real people or vacancies before real sign-in and `[Authorize]` are added.
- **Applications, posted vacancies and approvals are saved in the visitor's own browser.** They need a database.
- **File upload keeps only the file name.** Nothing is sent.
- **Emails and WhatsApp alerts are not sent.**

## Before real vacancies go live

- Replace the sample vacancies and employers, then set `"sample": false` in `Data/site.json`. This also lets Google index vacancies.
- Remove the preview notes in `ClientApp/src/ui.jsx` (`SampleNote`).
- Set `Site:BaseUrl` in `appsettings.json` to the real address.
- Have the privacy notice and terms reviewed. Settle the Labour Commissioner and data protection questions.
