
using T2._3_WebSockets.Hubs;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddSignalR();
builder.Services.AddCors(
   opciones =>
   {
       opciones.AddPolicy(name: "Default",
       policy =>
       {
           policy.WithOrigins("http://127.0.0.1:5500","http://127.0.0.1:5501")
           .AllowAnyMethod()
           .AllowAnyHeader();
       });
   }
);
var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}
app.MapHub<MyHub>("/MapacheWebSocketServer");
app.UseHttpsRedirection();

app.UseCors("Default");
app.UseRouting();

app.UseAuthorization();

app.MapStaticAssets();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Pasteleria}/{action=Index}/{id?}")
    .WithStaticAssets();
app.Run();
