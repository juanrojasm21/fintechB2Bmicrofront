import { AppDispatcher, FluxAction } from "./dispatcher";
import { ActionTypes } from "./actionTypes";

// Datos mock de facturas (subset del dominio proveedor)
export interface Invoice {
  id: string;
  provider: string;
  payer: string;
  amount: number;
  issueDate: string;
  dueDate: string;
  risk: "low" | "medium" | "high";
  status: "accepted" | "pending" | "rejected" | "endorsed";
  dianStatus: string;
}

export const mockInvoices: Invoice[] = [
  { id: "FE-01", provider: "TechCorp S.A.S", payer: "Empresa Ejemplo S.A.", amount: 10000000, issueDate: "2026-03-15", dueDate: "2026-04-14", risk: "low", status: "accepted", dianStatus: "Validada" },
  { id: "FE-02", provider: "Servicios Pro Ltda", payer: "Compañía ABC S.A.", amount: 5000000, issueDate: "2026-03-18", dueDate: "2026-04-17", risk: "medium", status: "accepted", dianStatus: "Validada" },
  { id: "FE-03", provider: "Industrias XYZ", payer: "Corporación Delta", amount: 20000000, issueDate: "2026-03-20", dueDate: "2026-05-19", risk: "high", status: "pending", dianStatus: "En revisión" },
];

export interface ProviderStoreState {
  isSubmitted: boolean;
  showError: boolean;
  isSigned: boolean;
  showAdditionalOptions: boolean;
  isLoading: boolean;
}

export interface WizardStoreState {
  currentStep: number;
  selectedInvoiceId: string | null;
  discountRate: string;
  acceptTerms: boolean;
  isComplete: boolean;
  isLoading: boolean;
}

type Listener = () => void;

class ProviderStore {
  private _providerState: ProviderStoreState;
  private _wizardState: WizardStoreState;
  private listeners: Set<Listener> = new Set();

  constructor() {
    this._providerState = {
      isSubmitted: false,
      showError: false,
      isSigned: false,
      showAdditionalOptions: false,
      isLoading: false,
    };

    this._wizardState = {
      currentStep: 1,
      selectedInvoiceId: null,
      discountRate: "2.5",
      acceptTerms: false,
      isComplete: false,
      isLoading: false,
    };

    AppDispatcher.register("providerStore", this.handleAction.bind(this));
  }

  private handleAction(action: FluxAction) {
    switch (action.type) {
      case ActionTypes.PROVIDER_VALIDATION_FAILED:
        this._providerState = { ...this._providerState, showError: true };
        setTimeout(() => {
          this._providerState = { ...this._providerState, showError: false };
          this.emitChange();
        }, 5000);
        break;
      case ActionTypes.PROVIDER_CLEAR_VALIDATION_ERROR:
        this._providerState = { ...this._providerState, showError: false };
        break;
      case ActionTypes.PROVIDER_SUBMIT_PENDING:
        this._providerState = { ...this._providerState, isLoading: true, showError: false };
        break;
      case ActionTypes.PROVIDER_SUBMIT_SUCCESS:
        this._providerState = { ...this._providerState, isLoading: false, isSubmitted: true };
        break;
      case ActionTypes.PROVIDER_SUBMIT_FAIL:
        this._providerState = { ...this._providerState, isLoading: false };
        break;
      case ActionTypes.RESET_OFFER:
        this._providerState = { isSubmitted: false, showError: false, isSigned: false, showAdditionalOptions: false, isLoading: false };
        break;
      case ActionTypes.TOGGLE_SIGNED:
        this._providerState = { ...this._providerState, isSigned: action.payload };
        break;
      case ActionTypes.TOGGLE_ADDITIONAL_OPTIONS:
        this._providerState = { ...this._providerState, showAdditionalOptions: !this._providerState.showAdditionalOptions };
        break;

      case ActionTypes.WIZARD_NEXT:
        if (this._wizardState.currentStep < 3)
          this._wizardState = { ...this._wizardState, currentStep: this._wizardState.currentStep + 1 };
        break;
      case ActionTypes.WIZARD_BACK:
        if (this._wizardState.currentStep > 1)
          this._wizardState = { ...this._wizardState, currentStep: this._wizardState.currentStep - 1 };
        break;
      case ActionTypes.WIZARD_SELECT_INVOICE:
        this._wizardState = { ...this._wizardState, selectedInvoiceId: action.payload };
        break;
      case ActionTypes.WIZARD_SET_DISCOUNT:
        this._wizardState = { ...this._wizardState, discountRate: action.payload };
        break;
      case ActionTypes.WIZARD_ACCEPT_TERMS:
        this._wizardState = { ...this._wizardState, acceptTerms: action.payload };
        break;
      case ActionTypes.WIZARD_SUBMIT_PENDING:
        this._wizardState = { ...this._wizardState, isLoading: true };
        break;
      case ActionTypes.WIZARD_SUBMIT_SUCCESS:
        this._wizardState = { ...this._wizardState, isLoading: false, isComplete: true };
        break;
      case ActionTypes.WIZARD_SUBMIT_FAIL:
        this._wizardState = { ...this._wizardState, isLoading: false };
        break;
      case ActionTypes.WIZARD_RESET:
        this._wizardState = { currentStep: 1, selectedInvoiceId: null, discountRate: "2.5", acceptTerms: false, isComplete: false, isLoading: false };
        break;

      default:
        return;
    }
    this.emitChange();
  }

  getProviderState(): ProviderStoreState { return this._providerState; }
  getWizardState(): WizardStoreState { return this._wizardState; }
  getWizardSelectedInvoice(): Invoice | null {
    return mockInvoices.find((inv) => inv.id === this._wizardState.selectedInvoiceId) || null;
  }

  addListener(listener: Listener) { this.listeners.add(listener); }
  removeListener(listener: Listener) { this.listeners.delete(listener); }
  private emitChange() { this.listeners.forEach((l) => l()); }
}

export const providerStore = new ProviderStore();
