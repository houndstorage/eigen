import React from "react"
import { View } from "react-native"

const EmptyMapComponent = ({ children, style }) => React.createElement(View, { style }, children)

const Mapbox = {
  MapView: EmptyMapComponent,
  Camera: EmptyMapComponent,
  PointAnnotation: EmptyMapComponent,
  ShapeSource: EmptyMapComponent,
  SymbolLayer: EmptyMapComponent,
  CircleLayer: EmptyMapComponent,
  UserLocation: EmptyMapComponent,
  UserTrackingModes: { Follow: 1 },
  setAccessToken: () => {},
}

export const ShapeSource = EmptyMapComponent

export default Mapbox
