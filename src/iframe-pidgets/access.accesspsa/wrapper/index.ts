import { PidgetSettings } from './PidgetSettings';
import {
    IframeProductWidgetLoadProps,
    IframeProductWidgetLoadResponse,
    registerIframeProductWidget,
} from '@workspace/utils';

async function load(
    props: IframeProductWidgetLoadProps<PidgetSettings>,
): Promise<IframeProductWidgetLoadResponse> {
    // when in the local harness the instanceid of your product
    // will be hardcoded to instance1 but you can manually set this here for testing if you wish
    const instanceId = props.instanceId;
    return {
        url: `${props.settings.defaultUrl}?instanceId=${instanceId}`,
        defaultUrl: `${props.settings.defaultUrl}?instanceId=${instanceId}`,
    };
}

registerIframeProductWidget<PidgetSettings, unknown>({
    load,
});
