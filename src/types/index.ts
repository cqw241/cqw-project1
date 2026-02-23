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
    is_primary_next?: boolean; // 是否为最推荐的“下一站”
}

export interface Attraction {
    id: string;
    name: string;
    theme: Theme;
    location: Location;
    core_value: string; // 一句话回答：为什么不可替代？
    historical_status: {
        guangzhou?: string; // 在广州史的地位
        china?: string;     // 在中国史的地位
        world?: string;     // 在世界史的地位
    };
    historical_significance: string;
    supporting_details: string[];
    connections: Connection[];
    distance?: number; // 当前位置距离
    timeline_order?: number; // 用于主题页的脉络排序
}

export interface ThemeMetadata {
    id: Theme;
    displayName: string;
    color: string;
    badgeClass: string;
    description: string;
    coreNarrative: string;
}
