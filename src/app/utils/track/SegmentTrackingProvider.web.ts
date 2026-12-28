import { TrackingProvider } from "./providers"

export const SEGMENT_TRACKING_PROVIDER = "SEGMENT_TRACKING_PROVIDER"

export const SegmentTrackingProvider: TrackingProvider = {
  setup: () => {},
  identify: () => {},
  postEvent: () => {},
}
