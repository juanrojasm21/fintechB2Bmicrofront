import { AppDispatcher } from "./dispatcher";
import { ActionTypes } from "./actionTypes";

export const ProviderActions = {
  validationFailed: () => {
    AppDispatcher.dispatch({ type: ActionTypes.PROVIDER_VALIDATION_FAILED });
  },
  submitPending: () => {
    AppDispatcher.dispatch({ type: ActionTypes.PROVIDER_SUBMIT_PENDING });
  },
  submitSuccess: () => {
    AppDispatcher.dispatch({ type: ActionTypes.PROVIDER_SUBMIT_SUCCESS });
    // Notifica a otros MFEs que una factura fue ofertada
    window.dispatchEvent(
      new CustomEvent("fintech:invoice:offered", { detail: { invoiceId: "FE-9901" } })
    );
  },
  submitFail: () => {
    AppDispatcher.dispatch({ type: ActionTypes.PROVIDER_SUBMIT_FAIL });
  },
  resetOffer: () => {
    AppDispatcher.dispatch({ type: ActionTypes.RESET_OFFER });
  },
  toggleSigned: (signed: boolean) => {
    AppDispatcher.dispatch({ type: ActionTypes.TOGGLE_SIGNED, payload: signed });
  },
  toggleAdditionalOptions: () => {
    AppDispatcher.dispatch({ type: ActionTypes.TOGGLE_ADDITIONAL_OPTIONS });
  },
};

export const WizardActions = {
  next: () => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_NEXT });
  },
  back: () => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_BACK });
  },
  selectInvoice: (invoiceId: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_SELECT_INVOICE, payload: invoiceId });
  },
  setDiscount: (rate: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_SET_DISCOUNT, payload: rate });
  },
  acceptTerms: (accepted: boolean) => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_ACCEPT_TERMS, payload: accepted });
  },
  submitPending: () => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_SUBMIT_PENDING });
  },
  submitSuccess: () => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_SUBMIT_SUCCESS });
    // Notifica a otros MFEs que una factura fue ofertada vía wizard
    window.dispatchEvent(
      new CustomEvent("fintech:invoice:offered", { detail: { source: "wizard" } })
    );
  },
  submitFail: () => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_SUBMIT_FAIL });
  },
  reset: () => {
    AppDispatcher.dispatch({ type: ActionTypes.WIZARD_RESET });
  },
};
