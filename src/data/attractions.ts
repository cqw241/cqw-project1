import { Attraction, ThemeMetadata } from '@/types';

// 主题元数据
export const themeMetadata: Record<string, ThemeMetadata> = {
    'Maritime Silk Road': {
        id: 'Maritime Silk Road',
        displayName: '海上丝绸之路',
        color: '#D4AF37',
        badgeClass: 'maritime-badge',
        description: '从"官方祭祀"到"一口通商"，再到"现代港口"，见证广州作为两千年不衰商都的海洋基因。',
        coreNarrative: '海洋贸易的制度化演进',
    },
    'Innovation': {
        id: 'Innovation',
        displayName: '创新文化主题',
        color: '#00F0FF',
        badgeClass: 'innovation-badge',
        description: '"广州模式"的精神图腾，象征着广州从商贸城市向"产业与科技双轨创新"城市的关键转型。',
        coreNarrative: '改革开放的创新实践',
    },
    'Lingnan Culture': {
        id: 'Lingnan Culture',
        displayName: '岭南文化路线',
        color: '#C63628',
        badgeClass: 'lingnan-badge',
        description: '"岭南文化的根与魂"，通过建筑、园林、艺术三个维度，勾勒出广州从皇权中心、宗族社会到近代艺术发源地的完整文化图谱。',
        coreNarrative: '文化的多维传承',
    },
    'Red Tourism': {
        id: 'Red Tourism',
        displayName: '红色旅游路线',
        color: '#E60012',
        badgeClass: 'red-tourism-badge',
        description: '"近代革命策源地"，贯穿了从自发抗争到民主革命再到国共合作与决裂的完整波澜壮阔的历史进程。',
        coreNarrative: '革命的波澜壮阔历程',
    },
};

// 合并所有景点数据
export const attractionsData: Attraction[] = [
    // 海上丝绸之路主题
    {
        id: 'nanyue_king_palace',
        name: '西汉南越王宫博物馆',
        theme: 'Maritime Silk Road',
        location: {
            address: '越秀区中山四路316号',
            transport: '公园前站（1/2号线）',
            coordinates: [113.2644, 23.1291],
        },
        core_value: '两千年不衰商都的海洋基因起点',
        historical_status: {
            guangzhou: '广州建城史与海洋贸易的最早实物见证',
            china: '中国古代最早的跨洋贸易网络枢纽之一',
            world: '连接波斯、非洲等地的全球性贸易网络早期节点'
        },
        historical_significance: '广州作为"海上丝绸之路"发祥地的最早实物见证，证明了早在秦汉时期岭南便已存在跨洋的全球性贸易网络。',
        supporting_details: [
            '出土了波斯银盒、非洲象牙、红海乳香等大量舶来品，时间早于许多官方史书的记载。',
            '它是南越国的权力中心，赵佗的"和辑百越"政策为早期的海洋贸易提供了稳定的政治基础。',
        ],
        timeline_order: 1,
        connections: [
            {
                target_id: 'nanhai_god_temple',
                target_name: '南海神庙',
                relation_type: 'Evolution',
                description: '从王权的宫廷消费（王宫舶来品）演变为国家级的官方祭祀体系（神庙祭海），标志着海洋贸易的制度化。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'nanhai_god_temple',
        name: '南海神庙',
        theme: 'Maritime Silk Road',
        location: {
            address: '黄埔区庙头村',
            transport: '地铁13号线南海神庙站',
            coordinates: [113.4547, 23.1094],
        },
        core_value: '中国古代海上丝绸之路的"官方认证"标识',
        historical_status: {
            guangzhou: '广州港口贸易繁荣的官方祭祀中心',
            china: '中国四大海神庙中唯一完整保存的官方祭海场所',
            world: '古代海上丝绸之路起点的重要文化地标'
        },
        historical_significance: '中国古代海上丝绸之路的"官方认证"标识，是中国四大海神庙中唯一完整保存的官方祭海场所。',
        supporting_details: [
            '始建于隋文帝时期（594年），历代皇帝遣使祭祀，见证了国家对海洋贸易的重视。',
            '被称为"南方碑林"，碑刻记录了古代"夷舶往来"的盛况，是研究古代海路交通的石刻档案。',
        ],
        timeline_order: 2,
        connections: [
            {
                target_id: 'huaisheng_mosque',
                target_name: '怀圣寺（光塔）',
                relation_type: 'Contrast',
                description: '精神信仰的双重奏：一边是本土官方的海神祭祀，一边是外来商贾的伊斯兰信仰，共同构建了包容的贸易环境。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'huaisheng_mosque',
        name: '怀圣寺（光塔）',
        theme: 'Maritime Silk Road',
        location: {
            address: '越秀区光塔路56号',
            transport: '西门口站（1号线）',
            coordinates: [113.2581, 23.1299],
        },
        core_value: '伊斯兰文明与中华文明和平交汇的灯塔',
        historical_status: {
            guangzhou: '唐宋时期"蕃坊"（外国人居住区）的核心地标',
            china: '中国伊斯兰教最早创建的四大清真寺之一',
            world: '古代海上丝绸之路上重要的跨文化交流中心'
        },
        historical_significance: '唐宋时期"蕃坊"（外国人居住区）的核心地标，其光塔曾是珠江航道上指引商船的重要灯塔，象征着伊斯兰文明与中华文明的和平交汇。',
        supporting_details: [
            '唐代阿拉伯商人所建，是中国伊斯兰教最早创建的四大清真寺之一。',
            '独特的圆筒形光塔（邦克塔）兼具宗教召唤与航海导航功能，是古代珠江的"灯塔"。',
        ],
        timeline_order: 3,
        connections: [
            {
                target_id: 'thirteen_hongs_museum',
                target_name: '十三行博物馆',
                relation_type: 'Evolution',
                description: '从古代蕃坊的包容精神，到清代十三行的商业繁荣，再到近代沙面的权力转变。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'thirteen_hongs_museum',
        name: '十三行博物馆',
        theme: 'Maritime Silk Road',
        location: {
            address: '荔湾区文化公园内',
            transport: '文化公园站（6号线）',
            coordinates: [113.2387, 23.1225],
        },
        core_value: '清王朝"天子南库"的缩影',
        historical_status: {
            guangzhou: '清代广州商业繁荣的巅峰象征',
            china: '清代"一口通商"时期中国唯一对外贸易窗口',
            world: '18-19世纪全球贸易网络中最重要的东方枢纽'
        },
        historical_significance: '清王朝"天子南库"的缩影，展示了十三行作为当时中国唯一对外贸易窗口的垄断地位与辉煌。',
        supporting_details: [
            '建立在十三行商馆区遗址上，复原了"一口通商"时期中西贸易的盛景。',
            '不仅是商业中心，更是清代中西文化、法律、生活方式发生剧烈碰撞的前沿阵地。',
        ],
        timeline_order: 4,
        connections: [
            {
                target_id: 'shamian_island',
                target_name: '沙面岛',
                relation_type: 'Transformation',
                description: '历史的转折：鸦片战争后，十三行体制崩溃，贸易中心被迫转移至旁边的英法租界（沙面），标志着从主动开放走向被动开放。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'shamian_island',
        name: '沙面岛',
        theme: 'Maritime Silk Road',
        location: {
            address: '荔湾区沙面大街',
            transport: '黄沙站（1/6号线）',
            coordinates: [113.2356, 23.1241],
        },
        core_value: '中国近代贸易转型的"活化石"',
        historical_status: {
            guangzhou: '广州近代城市空间与建筑风格的欧化起点',
            china: '中国从传统商行贸易向现代殖民洋行经济蜕变的见证',
            world: '近代西方列强在华南地区的权力与资本中心'
        },
        historical_significance: '中国近代贸易转型的"活化石"，见证了广州从传统商行贸易向现代殖民洋行经济的痛苦蜕变。',
        supporting_details: [
            '原为珠江沙洲，1859年后被挖掘成人工岛设立英法租界。',
            '岛上保留了汇丰银行、太古洋行等150多座欧式建筑，是近代金融与外交权力的实体空间。',
        ],
        timeline_order: 5,
        connections: [
            {
                target_id: 'white_swan_hotel',
                target_name: '白天鹅宾馆',
                relation_type: 'Redemption',
                description: '从租界禁地到改革开放后由中国人建立的五星级宾馆，象征着历史主权的回归与新一轮的自主开放。',
                is_primary_next: true
            },
        ],
    },

    // 创新文化主题
    {
        id: 'white_swan_hotel',
        name: '白天鹅宾馆',
        theme: 'Innovation',
        location: {
            address: '荔湾区沙面南街1号',
            transport: '黄沙站（1/6号线）',
            coordinates: [113.2356, 23.1241],
        },
        core_value: '中国改革开放初期外资引入的"制度破冰"象征',
        historical_status: {
            guangzhou: '广州改革开放初期的城市名片',
            china: '中国第一家中外合作五星级酒店，打破阶层壁垒',
            world: '中国向世界展示开放姿态的重要窗口'
        },
        historical_significance: '中国改革开放初期外资引入的"制度破冰"象征，打破了当时高档酒店仅接待国宾的体制壁垒。',
        supporting_details: [
            '1983年开业，中国第一家中外合作五星级酒店，由霍英东与广东省政府合作投资。',
            '国内首家对普通市民开放的五星级酒店，打破了阶层限制。',
            '1984年邓小平在此登临28层眺望，以此举动肯定改革开放成果。',
        ],
        timeline_order: 1,
        connections: [
            {
                target_id: 'development_zone_statue',
                target_name: '开发区"开拓者"雕像',
                relation_type: 'Evolution',
                description: '从服务业的单点突破（宾馆），走向全产业的制度创新（经济技术开发区）。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'development_zone_statue',
        name: '开发区"开拓者"雕像',
        theme: 'Innovation',
        location: {
            address: '黄埔区开发大道与志诚大道交叉口',
            transport: '地铁5/6号线转公交',
            coordinates: [113.3892, 23.1092],
        },
        core_value: '"广州模式"的精神图腾',
        historical_status: {
            guangzhou: '广州从商贸城市向"产业与科技双轨创新"转型的起点',
            china: '1984年首批国家级经开区的时代缩影',
            world: '中国融入全球产业链的早期探索地'
        },
        historical_significance: '"广州模式"的精神图腾，象征着广州从商贸城市向"产业与科技双轨创新"城市的关键转型。',
        supporting_details: [
            '位于1984年首批国家级经开区，见证了广州早期的产业腾飞。',
            '雕像造型为工人托举科技分子结构，直观体现了"劳动+科技"的时代价值观。',
        ],
        timeline_order: 2,
        connections: [
            {
                target_id: 'tianhe_cbd',
                target_name: '天河CBD双子塔',
                relation_type: 'Evolution',
                description: '城市发展重心由"工业开发区"模式向"现代金融服务业"模式（CBD）跃迁。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'tianhe_cbd',
        name: '天河CBD双子塔',
        theme: 'Innovation',
        location: {
            address: '天河区珠江新城',
            transport: '珠江新城站',
            coordinates: [113.3289, 23.0645],
        },
        core_value: '"垂直城市"的现代典范',
        historical_status: {
            guangzhou: '广州现代化新中轴线的核心地标',
            china: '中国三大国家级中央商务区之一',
            world: '广州融入全球资本网络的物理载体'
        },
        historical_significance: '构筑了"垂直城市"的现代典范，标志着广州城市格局从传统中轴线向现代化新中轴线的彻底确立。',
        supporting_details: [
            '西塔与东塔分别于2010年和2016年建成，是中国超高层建筑技术的集大成者。',
            '集聚金融总部，是广州融入全球资本网络的物理载体。',
        ],
        timeline_order: 3,
        connections: [
            {
                target_id: 'canton_tower',
                target_name: '广州塔',
                relation_type: 'Dialogue',
                description: '珠江两岸的"双子星"与"小蛮腰"隔江相望，共同构成了现代广州的天际线叙事。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'canton_tower',
        name: '广州塔',
        theme: 'Innovation',
        location: {
            address: '海珠区阅江西路222号',
            transport: '珠江新城站',
            coordinates: [113.3106, 23.1078],
        },
        core_value: '21世纪广州城市升级的新地标',
        historical_status: {
            guangzhou: '后奥运时代广州的国际化野心与科技创新能力代表',
            china: '中国第二高的建筑，现代工程技术的杰作',
            world: '全球知名的高塔地标之一'
        },
        historical_significance: '21世纪广州城市升级的新地标，代表了后奥运时代广州的国际化野心与科技创新能力。',
        supporting_details: [
            '2010年建成，塔高600米，是中国第二高的建筑。',
            '集观光、娱乐、餐饮为一体，是广州融入全球大都市序列的标志性建筑。',
        ],
        timeline_order: 4,
        connections: [],
    },

    // 岭南文化主题
    {
        id: 'five_immortals_temple',
        name: '五仙观',
        theme: 'Lingnan Culture',
        location: {
            address: '越秀区惠福西路233号',
            transport: '公园前站（1/2号线）',
            coordinates: [113.2644, 23.1341],
        },
        core_value: '广州"羊城"别称的传说源头',
        historical_status: {
            guangzhou: '广州城市精神图腾与神话原点',
            china: '明代官方确立城市信仰体系的典型案例',
            world: '岭南本土信仰与道教文化融合的独特样本'
        },
        historical_significance: '广州"羊城"别称的传说源头，被誉为"岭南第一楼"的钟楼见证了明代官方对城市精神图腾的确立。',
        supporting_details: [
            '供奉传说中骑羊降临的五位仙人，保留有明代"仙人拇迹"石雕，是广州的"神话原点"。',
            '现存的岭南第一楼悬挂明代青铜大钟，曾具有发布标准时间与防火警示的城市管理功能。',
        ],
        timeline_order: 1,
        connections: [
            {
                target_id: 'chen_clan_ancestral_hall',
                target_name: '陈家祠',
                relation_type: 'Evolution',
                description: '从"神权"到"族权"：五仙观代表城市的守护神信仰，陈家祠则代表岭南宗族社会的巅峰形态。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'chen_clan_ancestral_hall',
        name: '陈家祠（陈氏书院）',
        theme: 'Lingnan Culture',
        location: {
            address: '荔湾区中山七路恩龙里34号',
            transport: '陈家祠站（1号线）',
            coordinates: [113.2495, 23.1188],
        },
        core_value: '岭南宗祠建筑艺术的巅峰之作',
        historical_status: {
            guangzhou: '清代广州宗族社会运作与审美趣味的最高体现',
            china: '中国传统宗祠建筑与书院结合的杰出代表',
            world: '被誉为"岭南建筑艺术明珠"的东方工艺瑰宝'
        },
        historical_significance: '岭南宗祠建筑艺术的巅峰之作，集"三雕二塑一铸"工艺大成，是清代广东宗族社会运作与审美趣味的最高体现。',
        supporting_details: [
            '由广东72县陈姓族人集资兴建，功能上兼具祭祖与为子弟备考科举的"书院"性质。',
            '被誉为"岭南建筑艺术明珠"，其装饰工艺（木雕、砖雕、灰塑等）铺满所有视线可及之处，极尽奢华。',
        ],
        timeline_order: 2,
        connections: [
            {
                target_id: 'yuyin_shan_fang',
                target_name: '余荫山房',
                relation_type: 'Contrast',
                description: '建筑尺度的极致对比：陈家祠展现的是宏大的宗族公共空间，余荫山房则展示了私密精致的文人私家园林。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'yuyin_shan_fang',
        name: '余荫山房',
        theme: 'Lingnan Culture',
        location: {
            address: '番禺区南村镇',
            transport: '地铁7号线板桥站转公交',
            coordinates: [113.3556, 22.9756],
        },
        core_value: '岭南古典园林"缩龙成寸"技法的代表作',
        historical_status: {
            guangzhou: '清代岭南士大夫"结庐人境"隐逸文化的缩影',
            china: '清代广东四大名园之一',
            world: '东方古典园林艺术在岭南地区的独特变体'
        },
        historical_significance: '岭南古典园林"缩龙成寸"技法的代表作，展现了清代岭南士大夫"结庐人境"的隐逸文化与审美追求。',
        supporting_details: [
            '清代广东四大名园之一，由辞官举人邬彬耗时3年建成，以小巧玲珑著称。',
            '通过回廊、花窗将亭台楼阁与自然景观紧密结合，在极有限的空间内营造出无尽的景深。',
        ],
        timeline_order: 3,
        connections: [
            {
                target_id: 'ten_fragrances_garden',
                target_name: '十香园',
                relation_type: 'Context',
                description: '文人精神的延续：从士大夫的休闲园林（余荫山房），走向孕育了革新画派的艺术家园林（十香园）。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'ten_fragrances_garden',
        name: '十香园',
        theme: 'Lingnan Culture',
        location: {
            address: '海珠区怀德大街3号',
            transport: '江南西站（2号线）',
            coordinates: [113.2703, 23.0952],
        },
        core_value: '岭南画派的摇篮',
        historical_status: {
            guangzhou: '晚清广州著名的写生与授徒场所',
            china: '中国近代绘画从传统向现代转型的先声',
            world: '东方美术革命的重要发源地之一'
        },
        historical_significance: '岭南画派的摇篮，居巢、居廉在此创立"撞水撞粉法"，开启了中国近代绘画从传统向现代转型的先声。',
        supporting_details: [
            '因园内种植十种香花而得名，是晚清广东著名的写生与授徒场所。',
            '培养了高剑父、陈树人等岭南画派创始人，直接影响了中国近代美术革命的方向。',
        ],
        timeline_order: 4,
        connections: [
            {
                target_id: 'cantonese_opera_museum',
                target_name: '粤剧艺术博物馆',
                relation_type: 'Parallel',
                description: '艺术形式的双璧：十香园通过绘画艺术革新岭南画坛，粤剧艺术博物馆则守护着岭南戏曲的传统精髓，二者共同构建了岭南文化的艺术生态。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'cantonese_opera_museum',
        name: '粤剧艺术博物馆',
        theme: 'Lingnan Culture',
        location: {
            address: '荔湾区恩宁路127号',
            transport: '长寿路站（1号线）',
            coordinates: [113.2380, 23.1122],
        },
        core_value: '非物质文化遗产"粤剧"的现代守护殿堂',
        historical_status: {
            guangzhou: '重现"红船时代"梨园风采的文化地标',
            china: '传统岭南园林与现代博物馆功能结合的典范',
            world: '世界级非物质文化遗产的活态传承中心'
        },
        historical_significance: '非物质文化遗产"粤剧"的现代守护殿堂，以园林式建筑重现了"红船时代"的梨园风采。',
        supporting_details: [
            '位于昔日名伶聚集的西关恩宁路，建筑获"鲁班奖"，是传统岭南园林与现代博物馆功能的完美结合。',
            '不仅展示戏服道具，更通过日演出的折子戏，实现了非遗的"活态传承"。',
        ],
        timeline_order: 5,
        connections: [],
    },

    // 红色旅游主题
    {
        id: 'sanyuanli_memorial',
        name: '三元里人民抗英斗争纪念馆',
        theme: 'Red Tourism',
        location: {
            address: '白云区广园中路34号',
            transport: '三元里站（2号线）',
            coordinates: [113.2852, 23.1663],
        },
        core_value: '中国民众民族意识觉醒的标志',
        historical_status: {
            guangzhou: '广州人民保家卫国英勇抗击外敌的丰碑',
            china: '中国近代史上中国人民第一次自发的大规模反抗外国侵略斗争的见证地',
            world: '近代反殖民主义斗争的重要历史节点'
        },
        historical_significance: '中国近代史上中国人民第一次自发的大规模反抗外国侵略斗争的见证地，标志着中国民众民族意识的觉醒。',
        supporting_details: [
            '1841年，面对英军暴行，103乡民众在"三星旗"下集结，利用诱敌深入战术击退英军。',
            '打破了英军"不可战胜"的神话，展示了民众武装（团练）在近代反侵略战争中的巨大潜力。',
        ],
        timeline_order: 1,
        connections: [
            {
                target_id: 'huanghuagang_park',
                target_name: '黄花岗七十二烈士墓园',
                relation_type: 'Evolution',
                description: '从自发反抗到自觉革命：三元里是农民的朴素排外，黄花岗则是革命党人为了明确政治理想（共和）的壮烈牺牲。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'huanghuagang_park',
        name: '黄花岗七十二烈士墓园',
        theme: 'Red Tourism',
        location: {
            address: '越秀区先烈中路79号',
            transport: '黄花岗站（6号线）',
            coordinates: [113.2761, 23.1385],
        },
        core_value: '辛亥革命前夜最惨烈、最悲壮的一役',
        historical_status: {
            guangzhou: '广州作为近代民主革命策源地的血色丰碑',
            china: '直接为武昌起义成功积蓄精神力量的革命圣地',
            world: '全球华侨支持中国民主革命的实体象征'
        },
        historical_significance: '辛亥革命前夜最惨烈、最悲壮的一役，被孙中山评价为"惊天地，泣鬼神"，直接为武昌起义的成功积蓄了精神力量。',
        supporting_details: [
            '1911年"三·二九"起义失败后，潘达微冒死收殓烈士遗骸葬于此。',
            '墓园是海内外华人共同捐资修建的，象征着全球华侨对中国民主革命的巨大支持。',
        ],
        timeline_order: 2,
        connections: [
            {
                target_id: 'sun_yat_sen_memorial_hall',
                target_name: '中山纪念堂',
                relation_type: 'Tribute',
                description: '精神领袖与牺牲者：纪念堂是为了纪念领导者孙中山，而黄花岗则是为了纪念追随他的先行者。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'sun_yat_sen_memorial_hall',
        name: '中山纪念堂',
        theme: 'Red Tourism',
        location: {
            address: '越秀区东风中路299号',
            transport: '纪念堂站（2号线）',
            coordinates: [113.2783, 23.1425],
        },
        core_value: '广州作为国民革命中心的象征',
        historical_status: {
            guangzhou: '广州近代城市中轴线上的核心政治地标',
            china: '孙中山"护法运动"与建立革命基地的历史见证',
            world: '纪念中国民主革命伟大先驱的标志性建筑'
        },
        historical_significance: '广州作为国民革命中心的象征，见证了孙中山"护法运动"的艰难探索以及他在广东建立革命基地的决心。',
        supporting_details: [
            '原址为总统府，孙中山在此就任非常大总统，誓师北伐。',
            '见证了陈炯明叛变等历史转折，促使孙中山最终决定"联俄联共"，改组国民党。',
        ],
        timeline_order: 3,
        connections: [
            {
                target_id: 'whampoa_military_academy',
                target_name: '黄埔军校',
                relation_type: 'Causality',
                description: '文治受挫后的武功觉醒：孙中山在经历军阀排挤（如陈炯明叛变）后，深刻意识到"建立党军"的重要性，从而创办黄埔军校。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'cpc_third_congress_site',
        name: '中共三大会址纪念馆',
        theme: 'Red Tourism',
        location: {
            address: '越秀区恤孤院路3号',
            transport: '东山口站（1/6号线）',
            coordinates: [113.2887, 23.1302],
        },
        core_value: '中国革命统一战线的源头',
        historical_status: {
            guangzhou: '广州作为大革命时期国共合作中心的见证',
            china: '正式确定共产党员以个人身份加入国民党策略的会议旧址',
            world: '国际共产主义运动在东方的重要战略转折点'
        },
        historical_significance: '中国革命统一战线的源头，正式确定了共产党员以个人身份加入国民党的策略，开启了第一次国共合作的大时代。',
        supporting_details: [
            '1923年召开，解决了国共合作的理论和实践难题，为后来的北伐战争奠定了政治基础。',
            '毛泽东在此次会议上进入中央领导核心，开始深度参与国共合作的具体工作。',
        ],
        timeline_order: 4,
        connections: [
            {
                target_id: 'peasant_movement_institute',
                target_name: '农讲所',
                relation_type: 'Outcome',
                description: '合作的成果：国共合作使得工农运动合法化，毛泽东得以利用国民党平台主办农讲所，培养农民运动骨干。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'peasant_movement_institute',
        name: '毛泽东同志主办农民运动讲习所旧址',
        theme: 'Red Tourism',
        location: {
            address: '越秀区中山四路42号',
            transport: '农讲所站（1号线）',
            coordinates: [113.2644, 23.1291],
        },
        core_value: '中国农民运动的"摇篮"',
        historical_status: {
            guangzhou: '广州大革命时期工农运动蓬勃发展的核心阵地',
            china: '毛泽东探索"农村包围城市"早期理论的实践场所',
            world: '马克思主义与中国农民运动相结合的早期试验田'
        },
        historical_significance: '中国农民运动的"摇篮"，毛泽东在此探索了"农村包围城市"的早期理论，培养了大批播火者。',
        supporting_details: [
            '1926年举办第六届，毛泽东任所长，周恩来、萧楚女等任教，学员毕业后奔赴全国发动农民。',
            '选址于番禺学宫（孔庙），是"马克思主义中国化"在物理空间上的有趣隐喻（红色的学堂）。',
        ],
        timeline_order: 5,
        connections: [
            {
                target_id: 'whampoa_military_academy',
                target_name: '黄埔军校',
                relation_type: 'Parallel',
                description: '一文一武，互为犄角：黄埔军校培养军事干部，农讲所培养农运干部，共同构成了大革命时期的骨干力量。',
                is_primary_next: false
            },
        ],
    },
    {
        id: 'whampoa_military_academy',
        name: '黄埔军校旧址纪念馆',
        theme: 'Red Tourism',
        location: {
            address: '黄埔区长洲岛',
            transport: '鱼珠站转轮渡',
            coordinates: [113.5089, 23.1089],
        },
        core_value: '中国将帅的摇篮',
        historical_status: {
            guangzhou: '广州作为近代中国军事变革策源地的标志',
            china: '国共两党合作创办的军事政治学校，改变了旧军队性质',
            world: '20世纪世界著名的四大军校之一'
        },
        historical_significance: '中国将帅的摇篮，国共两党合作创办的军事政治学校，彻底改变了中国旧军队"只知有军阀，不知有国家"的性质。',
        supporting_details: [
            '1924年在苏联和中共支持下创办，门口对联"升官发财请往他处，贪生怕死勿入斯门"震烁古今。',
            '走出了周恩来、叶剑英、聂荣臻等中共将领，以及杜聿明、陈诚等国民党将领，影响了整个半个世纪的中国战局。',
        ],
        timeline_order: 6,
        connections: [
            {
                target_id: 'guangzhou_uprising_memorial',
                target_name: '广州起义纪念馆',
                relation_type: 'Conflict',
                description: '同窗操戈的悲剧：国共分裂后，昔日的黄埔师生在广州起义中分属敌对阵营，进行了惨烈的巷战。',
                is_primary_next: true
            },
        ],
    },
    {
        id: 'guangzhou_uprising_memorial',
        name: '广州起义纪念馆（广州公社旧址）',
        theme: 'Red Tourism',
        location: {
            address: '越秀区起义路200号之一',
            transport: '公园前站（1/2号线）',
            coordinates: [113.2644, 23.1291],
        },
        core_value: '中国第一个城市苏维埃政权',
        historical_status: {
            guangzhou: '广州近代史上最壮烈的无产阶级革命遗址',
            china: '中共独立领导武装斗争、夺取大城市政权的英勇尝试',
            world: '被誉为"东方的巴黎公社"'
        },
        historical_significance: '建立了中国第一个城市苏维埃政权——"广州公社"，是中共独立领导武装斗争、夺取大城市政权的英勇尝试。',
        supporting_details: [
            '1927年12月11日爆发，张太雷、叶挺、叶剑英领导，虽然仅存在三天，但被誉为"东方的巴黎公社"。',
            '起义军佩戴红领带作为标志，这一鲜明的红色符号至今仍是广州红色文化的代表。',
        ],
        timeline_order: 7,
        connections: [],
    },
];


export const getAttractionsByTheme = (theme: string): Attraction[] => {
    return attractionsData.filter((attr) => attr.theme === theme);
};

export const getAttractionById = (id: string): Attraction | undefined => {
    return attractionsData.find((attr) => attr.id === id);
};

export const getConnectedAttraction = (
    targetId: string
): Attraction | undefined => {
    return attractionsData.find((attr) => attr.id === targetId);
};

// 将主题 ID 转为 URL 安全的 slug（空格→短横线，全小写）
// 例: 'Maritime Silk Road' → 'maritime-silk-road'
export const themeToSlug = (themeId: string): string =>
    themeId.toLowerCase().replace(/\s+/g, '-');

// 将 slug 还原为主题 ID
// 例: 'maritime-silk-road' → 'Maritime Silk Road'
export const slugToTheme = (slug: string): string | undefined =>
    Object.keys(themeMetadata).find((key) => themeToSlug(key) === slug);
