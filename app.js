const viewer = OpenSeadragon({
  id: "map",
  prefixUrl: "https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.1.1/images/",
  tileSources: "./map.dzi",
  showNavigationControl: false,
  showNavigator: false,
  visibilityRatio: 0.15,
  constrainDuringPan: false,
  animationTime: 0.8,
  maxZoomLevel: 25,
  gestureSettingsMouse: {
    scrollToZoom: true,
    clickToZoom: false,
    dblClickToZoom: true,
    dragToPan: true
  }
});
