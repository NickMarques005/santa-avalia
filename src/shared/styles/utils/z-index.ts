// Espelha shared/styles/tokens/_z-index.tokens.scss — mantenha os dois em sincronia.
export const Z_INDEX = {
  base: 0,
  aboveComponent: 2,
  slider: 4,
  balloon: 6,
  handleBarResizeImage: 8,

  sliderCard: 20,
  sliderControls: 30,

  resizeImageIndicator: 40,
  toolbarLocal: 50,
  toolboxLocal: 60,
  toolboxOverlayLocal: 62,

  sidebarLocal: 80,
  sidebarOverlayLocal: 78,
  componentFixed: 90,
  componentDragged: 95,
  header: 100,
  bottomNav: 105,

  dropdown: 200,
  dropdownMenu: 210,
  dropdownSubmenu: 220,
  dragItem: 250,
  sticky: 300,

  sidebarOverlay: 400,
  sidebar: 410,
  drawerOverlay: 400,
  drawer: 410,

  popover: 500,
  floatingPanel: 600,

  modalOverlay: 1000,
  modal: 1010,
  overlay: 1100,

  toast: 1200,
  tooltip: 1300,

  builderDragTrashCan: 6900,
  builderDragOverlay: 7000,

  appLoadingOverlay: 9999,
} as const;