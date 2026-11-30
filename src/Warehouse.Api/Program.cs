using Warehouse.Api;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<ReservationStore>();
var app = builder.Build();

app.MapGet("/health", () => Results.Ok(new { status = "ok" }));

app.MapGet("/api/stock/{sku}", (string sku, ReservationStore store) =>
    store.GetStock(sku) is { } stock ? Results.Ok(stock) : Results.NotFound());

app.MapPost("/api/reservations", (CreateReservation request, ReservationStore store) =>
{
    if (string.IsNullOrWhiteSpace(request.Sku) || request.Quantity <= 0)
        return Results.BadRequest(new { error = "Provide a SKU and a positive quantity." });

    var result = store.Create(request.Sku, request.Quantity);
    return result.Outcome switch
    {
        CreateOutcome.UnknownSku => Results.NotFound(new { error = "Unknown SKU." }),
        CreateOutcome.InsufficientStock => Results.Conflict(new { error = "Not enough stock." }),
        _ => Results.Created($"/api/reservations/{result.Reservation!.Id}", result.Reservation)
    };
});

app.MapGet("/api/reservations/{id:int}", (int id, ReservationStore store) =>
    store.Get(id) is { } reservation ? Results.Ok(reservation) : Results.NotFound());

app.MapPost("/api/reservations/{id:int}/cancel", (int id, ReservationStore store) =>
    store.Cancel(id) is { } reservation ? Results.Ok(reservation) : Results.NotFound());

app.MapGet("/api/reservations", (ReservationStore store, int page = 1, int pageSize = 10) =>
{
    if (page < 1 || pageSize is < 1 or > 50)
        return Results.BadRequest(new { error = "page must be positive; pageSize must be 1 to 50." });

    return Results.Ok(store.List(page, pageSize));
});

app.Run();
