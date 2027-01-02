import type { Meta, StoryObj } from '@storybook/react-vite';
import { CatalogExample } from '../CatalogExample';
const meta = { id: 'krds-identifier', title: 'KRDS/Identifier', component: CatalogExample } satisfies Meta<typeof CatalogExample>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: {"componentId": "identifier", "initialState": {"institutionName": "독립 예제 운영기관", "logo": {"src": "/local-assets/specimen-logo.svg"}, "theme": "light"}, "host": {"localOnly": true, "acceptChanges": true, "assetRequirement": "Native owner must supply actual local cleared fixture media/identity assets; descriptors do not prove existence, equivalence or rights."}} };
export const Dark: Story = { args: {"componentId": "identifier", "initialState": {"institutionName": "독립 예제 운영기관", "logo": {"src": "/local-assets/specimen-logo.svg"}, "theme": "dark"}, "host": {"localOnly": true, "acceptChanges": true, "assetRequirement": "Native owner must supply actual local cleared fixture media/identity assets; descriptors do not prove existence, equivalence or rights."}} };
export const FooterPlacement: Story = { args: {"componentId": "identifier", "initialState": {"institutionName": "독립 예제 운영기관", "logo": {"src": "/local-assets/specimen-logo.svg"}, "theme": "light"}, "host": {"localOnly": true, "acceptChanges": true, "parentLandmark": "contentinfo", "lastSubdivision": true, "assetRequirement": "Native owner must supply actual local cleared fixture media/identity assets; descriptors do not prove existence, equivalence or rights."}} };
