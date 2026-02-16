// 景点数据类型定义
export type Theme = 'Maritime Silk Road' | 'Innovation' | 'Lingnan Culture' | 'Red Tourism';

export type RelationType = 'Evolution' | 'Context' | 'Contrast' | 'Dialogue' | 'Causality' | 'Parallel' | 'Outcome' | 'Proximity' | 'Similarity' | 'Redemption' | 'Transformation' | 'Echo' | 'Similarity' | 'DeepDive' | 'Expansion' | 'Cycle' | 'Conflict' | 'Tribute';

export interface Location {
    address: string;
    transport: string;
    coordinates?: [number, number]; // [lng, lat] for Mapbox
}

export interface Connection {
    target_id: string;
    target_name: string;
    relation_type: RelationType;
    description: string;
}

export interface Attraction {
    id: string;
    name: string;
    theme: Theme;
    location: Location;
    historical_significance: string;
    supporting_details: string[];
    connections: Connection[];
    distance?: number; // 当前位置距离
}

export interface ThemeMetadata {
    id: Theme;
    displayName: string;
    color: string;
    badgeClass: string;
    description: string;
    coreNarrative: string;
}
