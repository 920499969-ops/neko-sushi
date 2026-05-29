import type { Seat } from '../types/reservation';

export const seats: Seat[] = [
  {
    id: 'counter-a',
    label: '吧台 A 席',
    area: '桧木吧台',
    capacity: 1,
    description: '近距离观赏师傅握寿司的最佳位置，桧木吧台前独享体验。',
  },
  {
    id: 'counter-b',
    label: '吧台 B 席',
    area: '桧木吧台',
    capacity: 1,
    description: '吧台转角位，可以一览板前全景，适合拍照打卡。',
  },
  {
    id: 'counter-c',
    label: '吧台 C 席',
    area: '桧木吧台',
    capacity: 1,
    description: '靠近食材展示柜，能感受当季鱼获的鲜美氛围。',
  },
  {
    id: 'tatami-2',
    label: '榻榻米双人席',
    area: '和式座敷',
    capacity: 2,
    description: '传统榻榻米双人座，窗外和风庭园景致，适合约会。',
  },
  {
    id: 'tatami-4',
    label: '榻榻米四人席',
    area: '和式座敷',
    capacity: 4,
    description: '宽敞的榻榻米四人座，家族聚餐或朋友小聚的温馨之选。',
  },
  {
    id: 'neko-room',
    label: '猫部屋',
    area: '猫咪主题包间',
    capacity: 6,
    description: '猫咪主题包间，墙上有猫形装饰，大福常来串门。可容纳6人。',
  },
  {
    id: 'sakura-room',
    label: '樱花包间',
    area: '樱花主题包间',
    capacity: 8,
    description: '以樱花为主题的和风包间，适合商务宴请或特别纪念日。',
  },
  {
    id: 'window-2',
    label: '窗边双人席',
    area: '窗边景观区',
    capacity: 2,
    description: '临窗而坐，巨鹿路的梧桐街景尽收眼底，午后光线绝美。',
  },
];
