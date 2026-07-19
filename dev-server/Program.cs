using Microsoft.Extensions.FileProviders;
using System.IO;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Get workspace root directory (one level up from dev-server/)
var workspaceRoot = Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, ".."));

// Configure static file serving from workspace root
app.UseFileServer(new FileServerOptions
{
    FileProvider = new PhysicalFileProvider(workspaceRoot),
    RequestPath = "",
    EnableDefaultFiles = true
});

Console.WriteLine($"[DEV SERVER ACTIVE] Hosting workspace files at: http://localhost:5001");
app.Run("http://localhost:5001");
