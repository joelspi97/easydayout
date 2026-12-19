# EasyDayOut placeholder images

Use the PNGs in [public/images/placeholders](../public/images/placeholders/).
In the app, prefix the exact filename below with `/images/placeholders/`.
For example, `CAFE` uses `/images/placeholders/cafe-and-coffee.png`.

## Saved plans

OpenAI assigns each intended activity an app category in the single
planning response. Validate categories before Geoapify discovery. Keep the first activity's
category in memory as `coverCategory` and persist it only on **Save plan**.
Replacing a venue for the same activity preserves the cover. If the first
activity changes, use its independently assigned category on the next save.

On `/my-trips`, look up the saved value in this table. Use `SYDNEY` for
missing or unknown values, even if a later stop matches. Never derive the
saved value from venue data. Loading, scrolling, refreshing and prefetching
the grid must make zero Geoapify or OpenAI requests.

| `coverCategory` | Activity | File |
| --- | --- | --- |
| `CAFE` | Café & Coffee | [cafe-and-coffee.png](../public/images/placeholders/cafe-and-coffee.png) |
| `BRUNCH` | Breakfast & Brunch | [breakfast-and-brunch.png](../public/images/placeholders/breakfast-and-brunch.png) |
| `DINING` | Restaurant & Dining | [restaurant-and-dining.png](../public/images/placeholders/restaurant-and-dining.png) |
| `DESSERTS` | Bakery & Desserts | [bakery-and-desserts.png](../public/images/placeholders/bakery-and-desserts.png) |
| `BARS` | Bars & Pubs | [bars-and-pubs.png](../public/images/placeholders/bars-and-pubs.png) |
| `BEACH` | Beach | [beach.png](../public/images/placeholders/beach.png) |
| `PARKS` | Parks & Gardens | [parks-and-gardens.png](../public/images/placeholders/parks-and-gardens.png) |
| `HIKING` | Nature & Hiking | [nature-and-hiking.png](../public/images/placeholders/nature-and-hiking.png) |
| `SCENIC_VIEWS` | Scenic Views & Waterfront | [scenic-views-and-waterfront.png](../public/images/placeholders/scenic-views-and-waterfront.png) |
| `LANDMARKS` | Landmarks & Sightseeing | [landmarks-and-sightseeing.png](../public/images/placeholders/landmarks-and-sightseeing.png) |
| `ART_AND_CULTURE` | Museums & Art Galleries | [museums-and-art-galleries.png](../public/images/placeholders/museums-and-art-galleries.png) |
| `SHOWS` | Cinema, Theatre & Live Shows | [cinema-theatre-and-live-shows.png](../public/images/placeholders/cinema-theatre-and-live-shows.png) |
| `GAMES` | Games & Fun Activities | [games-and-fun-activities.png](../public/images/placeholders/games-and-fun-activities.png) |
| `WILDLIFE` | Wildlife & Aquariums | [wildlife-and-aquariums.png](../public/images/placeholders/wildlife-and-aquariums.png) |
| `SHOPPING` | Markets & Shopping | [markets-and-shopping.png](../public/images/placeholders/markets-and-shopping.png) |
| `THEME_PARKS` | Amusement & Theme Parks | [amusement-and-theme-parks.png](../public/images/placeholders/amusement-and-theme-parks.png) |
| `NIGHTLIFE` | Nightlife & Dancing | [nightlife-and-dancing.png](../public/images/placeholders/nightlife-and-dancing.png) |
| `SYDNEY` | Sydney (default) | [sydney-harbour-default.png](../public/images/placeholders/sydney-harbour-default.png) |

## Itinerary details

Use a local image for every stop in development and production. Label it
as representative and ignore external image URLs and Wikimedia references.

1. Match the most specific supported entry in the venue's [Geoapify categories](https://apidocs.geoapify.com/docs/places/).
   For example, prefer `catering.cafe.ice_cream` → `DESSERTS` over
   `catering.cafe` → `CAFE`. Map `entertainment.museum` to `ART_AND_CULTURE`.
2. If no entry matches, use the planned activity category.
3. If neither matches, use `SYDNEY`.

Repeat this lookup when a venue changes. Keep it separate from the saved
plan's `coverCategory`. Neither lookup needs an extra API call.
