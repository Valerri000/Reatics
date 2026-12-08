'use client'

import React, { useEffect, useRef } from 'react'

import { areaFeature, type AreaPoint } from '@/lib/mapArea'
import { activePinRadius, pinRadius } from '@/lib/mapHover'
import { pinFeatureCollection, type MapPinInput } from '@/lib/mapPins'
import { pinColor, pinPulse, pinRippleColor } from '@/lib/mapPinMotion'
import { geocodesOnMove, pinsAfterMove } from '@/lib/mapMove'
import { mapCluster, mapStyle } from '@/lib/mapStage'
import { mapPhoto } from '@/lib/pageImages'

type MapboxMap = {
  addSource: (id: string, source: unknown) => void
  addLayer: (layer: unknown) => void
  getSource: (id: string) => { setData: (data: unknown) => void } | undefined
  getLayer: (id: string) => unknown
  removeLayer: (id: string) => void
  removeSource: (id: string) => void
  isStyleLoaded: () => boolean
  once: (event: string, handler: () => void) => void
  on: (event: string, handler: (event: { lngLat?: { lat: number; lng: number }; point?: { x: number; y: number } }) => void) => void
  setPaintProperty: (layer: string, name: string, value: unknown) => void
  queryRenderedFeatures: (point: { x: number; y: number }, options: { layers: string[] }) => Array<{ properties?: { slug?: string } }>
  setStyle: (style: string) => void
  zoomIn: () => void
  zoomOut: () => void
  flyTo: (options: { center: [number, number]; zoom: number }) => void
  resize: () => void
  remove: () => void
}

export type MapHandle = {
  zoomIn: () => void
  zoomOut: () => void
  flyTo: (latitude: number, longitude: number, zoom?: number) => void
}

export function MapStage({
  token,
  points,
  satellite,
  area = [],
  drawing = false,
  activeSlug = null,
  onActive,
  onOpen,
  onPick,
  onHandle,
}: {
  token: string
  points: MapPinInput[]
  satellite: boolean
  area?: AreaPoint[]
  drawing?: boolean
  activeSlug?: string | null
  onActive?: (slug: string | null) => void
  onOpen?: (slug: string) => void
  onPick?: (point: AreaPoint) => void
  onHandle: (handle: MapHandle | null) => void
}) {
  const node = useRef<HTMLDivElement>(null)
  const mapRef = useRef<MapboxMap | null>(null)
  const pointsRef = useRef(points)
  const areaRef = useRef(area)
  const drawingRef = useRef(drawing)
  const onPickRef = useRef(onPick)
  const onActiveRef = useRef(onActive)
  const onOpenRef = useRef(onOpen)
  pointsRef.current = points
  areaRef.current = area
  drawingRef.current = drawing
  onPickRef.current = onPick
  onActiveRef.current = onActive
  onOpenRef.current = onOpen

  useEffect(() => {
    if (!token || !node.current) {
      onHandle(null)
      return
    }
    let removed = false
    let frame = 0
    let created: MapboxMap | null = null
    let observer: ResizeObserver | null = null
    void import('mapbox-gl').then(async (mod) => {
      await import('mapbox-gl/dist/mapbox-gl.css')
      if (removed || !node.current) return
      const mapbox = mod.default
      mapbox.accessToken = token
      const first = pointsRef.current[0]
      created = new mapbox.Map({
        container: node.current,
        style: mapStyle(false),
        center: first ? [first.longitude, first.latitude] : [-118.25, 34.05],
        zoom: first ? 11 : 8,
      }) as MapboxMap
      mapRef.current = created
      created.on('click', (event) => {
        const latitude = event.lngLat?.lat
        const longitude = event.lngLat?.lng
        if (drawingRef.current && latitude != null && longitude != null) {
          onPickRef.current?.({ latitude, longitude })
          return
        }
        const slug = pinUnder(created, event.point)
        if (slug) onOpenRef.current?.(slug)
      })
      created.on('mousemove', (event) => {
        onActiveRef.current?.(pinUnder(created, event.point))
      })
      created.on('moveend', () => {
        pinsAfterMove(pointsRef.current)
        geocodesOnMove('pan')
      })
      created.on('zoomend', () => {
        pinsAfterMove(pointsRef.current)
        geocodesOnMove('zoom')
      })
      paintListings(created, pointsRef.current)
      paintArea(created, areaRef.current)
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const started = performance.now()
      const pulse = (now: number) => {
        if (removed) return
        frame = requestAnimationFrame(pulse)
        if (reduceMotion || !created?.getLayer('pins-pulse')) return
        paintPulse(created, 'pins-pulse', pinPulse(now - started))
      }
      frame = requestAnimationFrame(pulse)
      observer = new ResizeObserver(() => created?.resize())
      if (node.current) observer.observe(node.current)
      created.resize()
      onHandle({
        zoomIn: () => created?.zoomIn(),
        zoomOut: () => created?.zoomOut(),
        flyTo: (latitude, longitude, zoom = 14) => created?.flyTo({ center: [longitude, latitude], zoom }),
      })
    })
    return () => {
      removed = true
      cancelAnimationFrame(frame)
      observer?.disconnect()
      created?.remove()
      mapRef.current = null
      onHandle(null)
    }
  }, [token, onHandle])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    map.setStyle(mapStyle(satellite))
    map.once('style.load', () => {
      paintListings(map, pointsRef.current)
      paintArea(map, areaRef.current)
    })
  }, [satellite])

  useEffect(() => {
    const map = mapRef.current
    if (!map?.isStyleLoaded()) return
    const features = pinFeatureCollection(points)
    map.getSource('listings')?.setData(features)
    map.getSource('listing-ripples')?.setData(features)
    paintArea(map, area)
  }, [points, area])

  useEffect(() => {
    const map = mapRef.current
    if (!map?.getLayer('pins')) return
    map.setPaintProperty('pins', 'circle-radius', [
      'case',
      ['==', ['get', 'slug'], activeSlug || ''],
      activePinRadius,
      pinRadius,
    ])
  }, [activeSlug])

  if (!token) return <img src={mapPhoto} alt="" className="map-fallback" />
  return <div ref={node} className="map-stage" />
}

function paintPulse(map: MapboxMap, layer: string, frame: { radius: number; opacity: number }) {
  map.setPaintProperty(layer, 'circle-radius', frame.radius)
  map.setPaintProperty(layer, 'circle-opacity', frame.opacity * 0.22)
  map.setPaintProperty(layer, 'circle-stroke-opacity', frame.opacity)
}

function pinUnder(map: MapboxMap | null, point?: { x: number; y: number }) {
  if (!map || !point) return null
  const layers = ['pins', 'pins-pulse'].filter((id) => map.getLayer(id))
  if (!layers.length) return null
  const features = map.queryRenderedFeatures(point, { layers })
  const slug = features[0]?.properties?.slug
  return slug || null
}

function paintListings(map: MapboxMap, points: MapPinInput[]) {
  const draw = () => {
    if (map.getLayer('clusters')) map.removeLayer('clusters')
    if (map.getLayer('pins')) map.removeLayer('pins')
    if (map.getLayer('pins-pulse')) map.removeLayer('pins-pulse')
    if (map.getSource('listings')) map.removeSource('listings')
    if (map.getSource('listing-ripples')) map.removeSource('listing-ripples')
    const features = pinFeatureCollection(points)
    map.addSource('listings', {
      type: 'geojson',
      data: features,
      ...mapCluster,
    })
    map.addSource('listing-ripples', {
      type: 'geojson',
      data: features,
    })
    map.addLayer({
      id: 'clusters',
      type: 'circle',
      source: 'listings',
      filter: ['has', 'point_count'],
      paint: { 'circle-color': '#2563eb', 'circle-radius': 18 },
    })
    map.addLayer({
      id: 'pins-pulse',
      type: 'circle',
      source: 'listing-ripples',
      paint: {
        'circle-color': pinColor,
        'circle-radius': 12,
        'circle-opacity': 0.2,
        'circle-blur': 0.05,
        'circle-stroke-color': pinRippleColor,
        'circle-stroke-width': 3,
        'circle-stroke-opacity': 0.9,
      },
    })
    map.addLayer({
      id: 'pins',
      type: 'circle',
      source: 'listings',
      filter: ['!', ['has', 'point_count']],
      paint: {
        'circle-color': pinColor,
        'circle-radius': pinRadius,
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 3,
      },
    })
  }
  if (map.isStyleLoaded()) draw()
  else map.once('load', draw)
}

function paintArea(map: MapboxMap, area: AreaPoint[]) {
  const draw = () => {
    const data = areaFeature(area)
    const source = map.getSource('area')
    if (source) {
      source.setData(data)
      return
    }
    map.addSource('area', { type: 'geojson', data })
    map.addLayer({
      id: 'area-fill',
      type: 'fill',
      source: 'area',
      paint: { 'fill-color': '#2563eb', 'fill-opacity': 0.15 },
    })
    map.addLayer({
      id: 'area-line',
      type: 'line',
      source: 'area',
      paint: { 'line-color': '#2563eb', 'line-width': 2 },
    })
  }
  if (map.isStyleLoaded()) draw()
  else map.once('load', draw)
}
