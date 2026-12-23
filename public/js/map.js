// Shows the listing on a map. The token and coordinates come from the data-* attributes on #map.
const mapContainer = document.getElementById("map");
const coordinates = JSON.parse(mapContainer.dataset.coordinates);

mapboxgl.accessToken = mapContainer.dataset.token;

const map = new mapboxgl.Map({
    container: mapContainer,
    style: "mapbox://styles/mapbox/streets-v12",
    projection: "globe",
    zoom: 9,
    center: coordinates,
});

map.addControl(new mapboxgl.NavigationControl());
// Otherwise the map captures the mouse wheel while the user is scrolling down the page
map.scrollZoom.disable();

map.on("style.load", () => map.setFog({}));

new mapboxgl.Marker({ color: "red" }).setLngLat(coordinates).addTo(map);
