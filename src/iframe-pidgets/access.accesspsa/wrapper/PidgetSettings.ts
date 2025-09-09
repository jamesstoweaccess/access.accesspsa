import { identityUrl, workspaceUrl } from '@workspace/utils';

export type PidgetSettings = {
    defaultUrl: string;
    //microFrontendConfiguration: MicrofrontendConfigSection;
    clientId: string;
    redirectUri: string;
    apiUri: string;
    admServiceUrl: string;
    identityUrl: identityUrl;
    workspaceUrl: workspaceUrl;
    launchdarklyClientId: string;
};
