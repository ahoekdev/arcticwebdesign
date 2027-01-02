namespace Api.Features.Items;

public record Item(int Id, string Title);

public static class ItemsEndpoints
{
    public static void MapItemsEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/items", GetItems).WithName("GetItems");
    }

    private static Item[] GetItems() =>
    [
        new(1, "First item"),
        new(2, "Second item"),
        new(3, "Third item"),
    ];
}
