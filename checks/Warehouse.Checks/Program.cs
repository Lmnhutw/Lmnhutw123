using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

using var client = new HttpClient
{
    BaseAddress = new Uri(args.Length == 0 ? "http://127.0.0.1:5080" : args[0]),
    Timeout = TimeSpan.FromSeconds(10)
};

using var health = await client.GetAsync("/health");
Expect(HttpStatusCode.OK, health.StatusCode, "health status");

var originalStock = await AvailableAsync("SKU-101");
Expect(10, originalStock, "seed stock (restart the API before running checks)");

using var create = await client.PostAsJsonAsync("/api/reservations", new { sku = "SKU-101", quantity = 3 });
Expect(HttpStatusCode.Created, create.StatusCode, "create status");
var created = await create.Content.ReadFromJsonAsync<JsonElement>();
Expect("active", created.GetProperty("status").GetString(), "new reservation status");
Expect(7, await AvailableAsync("SKU-101"), "available after creating");

using var oversell = await client.PostAsJsonAsync("/api/reservations", new { sku = "SKU-101", quantity = 8 });
Expect(HttpStatusCode.Conflict, oversell.StatusCode, "oversell status");
Expect(7, await AvailableAsync("SKU-101"), "available after rejected reservation");

Console.WriteLine("Starter smoke checks passed.");

async Task<int> AvailableAsync(string sku)
{
    var json = await client.GetFromJsonAsync<JsonElement>($"/api/stock/{sku}");
    return json.GetProperty("available").GetInt32();
}

static void Expect<T>(T expected, T actual, string context)
{
    if (!EqualityComparer<T>.Default.Equals(expected, actual))
        throw new InvalidOperationException($"{context}: expected {expected}, got {actual}.");
}
