import { submitStep, resetForm, downloadLabel, initEventListeners } from './form-handler.js';

window.submitStep = submitStep;
window.resetForm = resetForm;
window.downloadLabel = downloadLabel;

document.addEventListener('DOMContentLoaded', initEventListeners);
