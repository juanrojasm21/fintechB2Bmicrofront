import { AppDispatcher } from "./dispatcher";
import { ActionTypes } from "./actionTypes";

export const InvoiceActions = {
  selectInvoice: (invoiceId: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.SELECT_INVOICE, payload: invoiceId });
  },
  clearSelectedInvoice: () => {
    AppDispatcher.dispatch({ type: ActionTypes.CLEAR_SELECTED_INVOICE });
  },
  setFilter: (filter: "all" | "low" | "medium" | "high") => {
    AppDispatcher.dispatch({ type: ActionTypes.SET_FILTER, payload: filter });
  },
  setSearch: (query: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.SET_INVOICE_SEARCH, payload: query });
  },
};

export const AssignmentActions = {
  submitPending: () => {
    AppDispatcher.dispatch({ type: ActionTypes.ASSIGNMENT_SUBMIT_PENDING });
  },
  submitSuccess: () => {
    AppDispatcher.dispatch({ type: ActionTypes.ASSIGNMENT_SUBMIT_SUCCESS });
    // Notifica a mf-pagador que una cesión fue aceptada
    window.dispatchEvent(
      new CustomEvent("fintech:invoice:assigned", { detail: { timestamp: Date.now() } })
    );
  },
  submitFail: () => {
    AppDispatcher.dispatch({ type: ActionTypes.ASSIGNMENT_SUBMIT_FAIL });
  },
  reset: () => {
    AppDispatcher.dispatch({ type: ActionTypes.RESET_ASSIGNMENT });
  },
};
