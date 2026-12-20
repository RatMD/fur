// Resolve the published declarations without Vite's ambient CSS module types.
import type { Alert, Button, Floating, RequestEndpoint } from '@rat.md/fur';
import { createApp } from 'vue';
import { createFur } from '@rat.md/fur';
import { Alert as AlertImport } from '@rat.md/fur/alert';
import { Button as ButtonImport } from '@rat.md/fur/button';
import { Floating as FloatingImport } from '@rat.md/fur/floating';
import { RequestEndpoint as EndpointImport } from '@rat.md/fur/request-endpoint';

const alertComponent: typeof Alert = AlertImport;
const button: typeof Button = ButtonImport;
const floating: typeof Floating = FloatingImport;
const endpoint: typeof RequestEndpoint = EndpointImport;

createApp({})
    .use(createFur())
    .component('Alert', alertComponent)
    .component('Button', button)
    .component('Floating', floating)
    .component('RequestEndpoint', endpoint);
