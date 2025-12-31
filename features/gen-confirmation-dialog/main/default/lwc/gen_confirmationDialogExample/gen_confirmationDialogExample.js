import { LightningElement } from 'lwc';
import Gen_confirmationDialog from 'c/gen_confirmationDialog';

export default class Gen_confirmationDialogExample extends LightningElement {

    async handleSimpleConfirmation() {
        const result = await Gen_confirmationDialog.open({
            heading: 'Confirm Action',
            content: 'Are you sure you want to proceed with this action?',
            buttons: ['Cancel', 'Confirm']
        });
        console.log('Simple confirmation result:', result);
    }

    async handleHtmlConfirmation() {
        const result = await Gen_confirmationDialog.open({
            heading: 'Warning',
            content: 'Are you sure you want to delete this item? <br/><span style="color: red;">This action cannot be undone.</span>',
            buttons: ['No', 'Yes']
        });
        console.log('HTML confirmation result:', result);
    }
}