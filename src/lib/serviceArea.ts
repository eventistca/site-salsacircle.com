// Towns Eddy travels to. Used by the service area map and by the business details given to Google.
// x and y place each town on the 580 x 520 map, projected from its latitude and longitude.
export const serviceArea = {
  home: { name: 'Guelph', x: 387, y: 219 },
  towns: [
    { name: 'Rockwood', x: 492, y: 115, labelX: 0, labelY: -20, anchor: 'middle' },
    { name: 'Waterloo', x: 111, y: 322, labelX: -14, labelY: -8, anchor: 'end' },
    { name: 'Kitchener', x: 143, y: 352, labelX: 0, labelY: 34, anchor: 'middle' },
    { name: 'Cambridge', x: 320, y: 470, labelX: 16, labelY: 6, anchor: 'start' },
  ],
}
