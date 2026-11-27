import { TECH_TOPICS } from './topics-tech';
import { RECOMMEND_TOPICS_A } from './recommend-a';
import { RECOMMEND_TOPICS_B } from './recommend-b';
import { PRICING_TOPICS_1 } from './pricing-1';
import { PRICING_TOPICS_2 } from './pricing-2';
import { PRICING_TOPICS_3 } from './pricing-3';
import { PRICING_TOPICS_4 } from './pricing-4';
import { BRAND_TOPICS_1 } from './brands-topic-1';
import { BRAND_TOPICS_2A } from './brands-topic-2a';
import { BRAND_TOPICS_2B } from './brands-topic-2b';
import { BRAND_TOPICS_3A } from './brands-topic-3a';
import { BRAND_TOPICS_3B } from './brands-topic-3b';
import { VPN_TOPICS_1 } from './vpn-1';
import { VPN_TOPICS_2 } from './vpn-2';
import { VPN_TOPICS_3 } from './vpn-3';
import { VPN_TOPICS_4 } from './vpn-4';
import { VPN_TOPICS_5A } from './vpn-5a';
import { VPN_TOPICS_5B } from './vpn-5b';
import { SERVICES_TOPICS_1 } from './services-1';
import { SERVICES_TOPICS_2 } from './services-2';
import { SERVICES_TOPICS_3 } from './services-3';
import { SERVICES_TOPICS_4 } from './services-4';
import { SERVICES_TOPICS_5 } from './services-5';
import { SERVICES_TOPICS_6A } from './services-6a';
import { SERVICES_TOPICS_6B } from './services-6b';
import { CLIENT_OS_TOPICS_1 } from './clients-os-1';
import { CLIENT_OS_TOPICS_2A } from './clients-os-2a';
import { CLIENT_OS_TOPICS_2B } from './clients-os-2b';
import { CLIENT_APP_TOPICS_1 } from './clients-apps-1';
import { CLIENT_APP_TOPICS_2 } from './clients-apps-2';
import { CLIENT_APP_TOPICS_3 } from './clients-apps-3';
import { CLIENT_APP_TOPICS_4 } from './clients-apps-4';
import { CLIENT_APP_TOPICS_5 } from './clients-apps-5';
import { CLIENT_APP_TOPICS_6 } from './clients-apps-6';
import { NETWORK_TOPICS_1 } from './network-1';
import { NETWORK_TOPICS_2 } from './network-2';
import { NETWORK_TOPICS_3 } from './network-3';
import { NETWORK_TOPICS_4 } from './network-4';
import { NETWORK_TOPICS_5 } from './network-5';
import { NETWORK_TOPICS_6 } from './network-6';
import { GUIDES_TOPICS_1 } from './guides-1';
import { GUIDES_TOPICS_1B } from './guides-1b';
import { GUIDES_TOPICS_2A } from './guides-2a';
import { GUIDES_TOPICS_2B } from './guides-2b';
import { GUIDES_TOPICS_3A } from './guides-3a';
import { GUIDES_TOPICS_3B } from './guides-3b';
import { GUIDES_TOPICS_4 } from './guides-4';
import { RISKS_TOPICS_1 } from './risks-1';
import { RISKS_TOPICS_2 } from './risks-2';
import { RISKS_TOPICS_3 } from './risks-3';
import { RISKS_TOPICS_4 } from './risks-4';
import { TS_DATA_TOPICS_1 } from './ts-data-1';
import { TS_DATA_TOPICS_2 } from './ts-data-2';
import { TS_DATA_TOPICS_3 } from './ts-data-3';
import { TS_DATA_TOPICS_4 } from './ts-data-4';
import { TS_DATA_TOPICS_5 } from './ts-data-5';
import { TS_DATA_TOPICS_6 } from './ts-data-6';
import { TS_DATA_TOPICS_7 } from './ts-data-7';
import { TS_DATA_TOPICS_8 } from './ts-data-8';
import type { PillarTopicDoc, TopicPillarId } from './types';

export type { PillarTopicDoc };

const UPGRADED_NETWORK: PillarTopicDoc[] = [
  ...NETWORK_TOPICS_1,
  ...NETWORK_TOPICS_2,
  ...NETWORK_TOPICS_3,
  ...NETWORK_TOPICS_4,
  ...NETWORK_TOPICS_5,
  ...NETWORK_TOPICS_6,
];

const UPGRADED_GUIDES: PillarTopicDoc[] = [
  ...GUIDES_TOPICS_1,
  ...GUIDES_TOPICS_1B,
  ...GUIDES_TOPICS_2A,
  ...GUIDES_TOPICS_2B,
  ...GUIDES_TOPICS_3A,
  ...GUIDES_TOPICS_3B,
  ...GUIDES_TOPICS_4,
];

export const CLIENT_PILLAR_TOPICS: PillarTopicDoc[] = [
  ...CLIENT_OS_TOPICS_1,
  ...CLIENT_OS_TOPICS_2A,
  ...CLIENT_OS_TOPICS_2B,
  ...CLIENT_APP_TOPICS_1,
  ...CLIENT_APP_TOPICS_2,
  ...CLIENT_APP_TOPICS_3,
  ...CLIENT_APP_TOPICS_4,
  ...CLIENT_APP_TOPICS_5,
  ...CLIENT_APP_TOPICS_6,
];

export const BRAND_PILLAR_TOPICS: PillarTopicDoc[] = [
  ...BRAND_TOPICS_1,
  ...BRAND_TOPICS_2A,
  ...BRAND_TOPICS_2B,
  ...BRAND_TOPICS_3A,
  ...BRAND_TOPICS_3B,
];

export const TROUBLESHOOTING_PILLAR_TOPICS: PillarTopicDoc[] = [
  ...TS_DATA_TOPICS_1,
  ...TS_DATA_TOPICS_2,
  ...TS_DATA_TOPICS_3,
  ...TS_DATA_TOPICS_4,
  ...TS_DATA_TOPICS_5,
  ...TS_DATA_TOPICS_6,
  ...TS_DATA_TOPICS_7,
  ...TS_DATA_TOPICS_8,
];

const UPGRADED_COMMERCIAL: PillarTopicDoc[] = [
  ...RECOMMEND_TOPICS_A,
  ...RECOMMEND_TOPICS_B,
  ...PRICING_TOPICS_1,
  ...PRICING_TOPICS_2,
  ...PRICING_TOPICS_3,
  ...PRICING_TOPICS_4,
  ...RISKS_TOPICS_1,
  ...RISKS_TOPICS_2,
  ...RISKS_TOPICS_3,
  ...RISKS_TOPICS_4,
];

const UPGRADED_VPN: PillarTopicDoc[] = [
  ...VPN_TOPICS_1,
  ...VPN_TOPICS_2,
  ...VPN_TOPICS_3,
  ...VPN_TOPICS_4,
  ...VPN_TOPICS_5A,
  ...VPN_TOPICS_5B,
];

const UPGRADED_SERVICES: PillarTopicDoc[] = [
  ...SERVICES_TOPICS_1,
  ...SERVICES_TOPICS_2,
  ...SERVICES_TOPICS_3,
  ...SERVICES_TOPICS_4,
  ...SERVICES_TOPICS_5,
  ...SERVICES_TOPICS_6A,
  ...SERVICES_TOPICS_6B,
];

export const ALL_PILLAR_TOPICS: PillarTopicDoc[] = [
  ...UPGRADED_COMMERCIAL,
  ...BRAND_PILLAR_TOPICS,
  ...UPGRADED_VPN,
  ...UPGRADED_SERVICES,
  ...UPGRADED_NETWORK,
  ...UPGRADED_GUIDES,
  ...CLIENT_PILLAR_TOPICS,
  ...TECH_TOPICS.filter(
    (t) => t.pillar !== 'vpn' && t.pillar !== 'services' && t.pillar !== 'network' && t.pillar !== 'guides',
  ),
];

export function getTopicsByPillar(pillar: TopicPillarId): PillarTopicDoc[] {
  return ALL_PILLAR_TOPICS.filter((t) => t.pillar === pillar);
}
