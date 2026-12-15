import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import styles from './Map.module.scss';

export interface MapPoint {
    id: string | number;
    lat: number;
    lng: number;
    title?: string;
}

interface MapProps {
    center: [number, number];
    zoom?: number;
    points?: MapPoint[];
}

export const Map = ({ center, zoom = 12, points = []}: MapProps) => {
    return (
        <MapContainer center={center} zoom={zoom} className={styles.map}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
            {points.map((p) => (
                <CircleMarker
                    key={p.id}
                    center={[p.lat, p.lng]}
                    radius={10}
                    pathOptions={{ color: '#4f46e5', fillColor: '#4f46e5', fillOpacity: 0.8 }}
                >
                    {p.title && <Popup>{p.title}</Popup>}
                </CircleMarker>
            ))}
        </MapContainer>
    );
};