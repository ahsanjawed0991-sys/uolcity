var builder = WebApplication.CreateBuilder(args);

// Razor Pages services
builder.Services.AddRazorPages();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}

// HTTPS redirection is left out so the classroom "http" profile works without
// a development certificate. Add app.UseHttpsRedirection(); here to enable it.
app.UseStaticFiles();
app.UseRouting();
app.UseAuthorization();

// Routes are based on the file names inside the Pages folder.
app.MapRazorPages();

app.Run();
