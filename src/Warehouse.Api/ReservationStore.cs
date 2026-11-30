namespace Warehouse.Api;

public sealed record CreateReservation(string? Sku, int Quantity);
public sealed record StockItem(string Sku, int Available);
public sealed record Reservation(int Id, string Sku, int Quantity, string Status);
public sealed record ReservationPage(Reservation[] Items, int Total, int Page, int PageSize);

internal enum CreateOutcome { Created, UnknownSku, InsufficientStock }

public sealed class ReservationStore
{
    private readonly object _gate = new();
    private readonly Dictionary<string, int> _stock = new(StringComparer.OrdinalIgnoreCase)
    {
        ["SKU-101"] = 10,
        ["SKU-202"] = 4
    };
    private readonly Dictionary<int, Reservation> _reservations = new();
    private int _nextId = 1;

    public StockItem? GetStock(string sku)
    {
        lock (_gate)
            return _stock.TryGetValue(sku, out var available) ? new StockItem(sku, available) : null;
    }

    public Reservation? Get(int id)
    {
        lock (_gate)
            return _reservations.GetValueOrDefault(id);
    }

    internal (CreateOutcome Outcome, Reservation? Reservation) Create(string sku, int quantity)
    {
        lock (_gate)
        {
            if (!_stock.TryGetValue(sku, out var available))
                return (CreateOutcome.UnknownSku, null);
            if (quantity > available)
                return (CreateOutcome.InsufficientStock, null);

            _stock[sku] = available - quantity;
            var reservation = new Reservation(_nextId++, sku, quantity, "active");
            _reservations.Add(reservation.Id, reservation);
            return (CreateOutcome.Created, reservation);
        }
    }

    public Reservation? Cancel(int id)
    {
        lock (_gate)
        {
            if (!_reservations.TryGetValue(id, out var current))
                return null;
            if (current.Status == "cancelled")
                return current;

            var updated = current with { Status = "cancelled" };
            _reservations[id] = updated;
            return updated;
        }
    }

    public ReservationPage List(int page, int pageSize)
    {
        lock (_gate)
        {
            var total = _reservations.Count;
            var offset = (long)(page - 1) * pageSize;
            var items = offset >= total
                ? Array.Empty<Reservation>()
                : _reservations.Values.OrderByDescending(item => item.Id)
                    .Skip((int)offset).Take(pageSize).ToArray();
            return new ReservationPage(items, total, page, pageSize);
        }
    }
}
