import { api } from 'lwc';
import LightningModal from 'lightning/modal';

export default class Gen_confirmationDialog extends LightningModal {

    @api content;
    @api heading;
    @api buttons = [];

    neutralLabels = new Set(['no', 'cancel', 'close']);

    get buttonsWithVariant() {
        return (this.buttons || []).map((label, i) => {
            const isNeutral = this.neutralLabels.has(String(label).toLowerCase());
            return {
                label,
                variant: isNeutral ? 'neutral' : 'brand',
                className: isNeutral ? 'slds-p-left_small btn-neutral' : 'slds-p-left_small btn-brand', 
                key: `${i}-${label}`
            };
        });
    }

    handleClickButton(event) {
        this.close(event.currentTarget.value);
    }
}