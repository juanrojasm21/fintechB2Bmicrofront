import { AppDispatcher, FluxAction } from "./dispatcher";
import { ActionTypes } from "./actionTypes";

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
  { id: "FE-04", provider: "Comercial Sur", payer: "Distribuidora Norte", amount: 2000000, issueDate: "2026-03-10", dueDate: "2026-04-09", risk: "low", status: "endorsed", dianStatus: "Validada" },
  { id: "FE-05", provider: "Logística Express", payer: "Transportes Rápidos", amount: 8500000, issueDate: "2026-03-22", dueDate: "2026-04-21", risk: "low", status: "accepted", dianStatus: "Validada" },
  { id: "FE-06", provider: "Construcciones Beta", payer: "Inversiones Gamma", amount: 35000000, issueDate: "2026-03-19", dueDate: "2026-06-17", risk: "high", status: "pending", dianStatus: "Pendiente validación" },
];

export interface InvoiceStoreState {
  invoices: Invoice[];
  selectedInvoiceId: string | null;
  filter: "all" | "low" | "medium" | "high";
  searchQuery: string;
  filteredInvoices: Invoice[];
  selectedInvoice: Invoice | null;
}

export interface AssignmentStoreState {
  isAccepted: boolean;
  isLoading: boolean;
}

type Listener = () => void;

class FactorStore {
  private _invoiceState: InvoiceStoreState;
  private _assignmentState: AssignmentStoreState;
  private listeners: Set<Listener> = new Set();

  constructor() {
    this._invoiceState = {
      invoices: mockInvoices,
      selectedInvoiceId: null,
      filter: "all",
      searchQuery: "",
      filteredInvoices: mockInvoices,
      selectedInvoice: null,
    };

    this._assignmentState = {
      isAccepted: false,
      isLoading: false,
    };

    AppDispatcher.register("factorStore", this.handleAction.bind(this));
  }

  private recomputeDerived() {
    const { invoices, filter, selectedInvoiceId, searchQuery } = this._invoiceState;
    let list = filter === "all" ? invoices : invoices.filter((inv) => inv.risk === filter);
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (inv) =>
          inv.id.toLowerCase().includes(q) ||
          inv.provider.toLowerCase().includes(q) ||
          inv.payer.toLowerCase().includes(q)
      );
    }
    const selectedInvoice = invoices.find((inv) => inv.id === selectedInvoiceId) || null;
    this._invoiceState = { ...this._invoiceState, filteredInvoices: list, selectedInvoice };
  }

  private handleAction(action: FluxAction) {
    switch (action.type) {
      case ActionTypes.SELECT_INVOICE:
        this._invoiceState = { ...this._invoiceState, selectedInvoiceId: action.payload };
        this.recomputeDerived();
        break;
      case ActionTypes.CLEAR_SELECTED_INVOICE:
        this._invoiceState = { ...this._invoiceState, selectedInvoiceId: null };
        this.recomputeDerived();
        break;
      case ActionTypes.SET_FILTER:
        this._invoiceState = { ...this._invoiceState, filter: action.payload };
        this.recomputeDerived();
        break;
      case ActionTypes.SET_INVOICE_SEARCH:
        this._invoiceState = { ...this._invoiceState, searchQuery: action.payload ?? "" };
        this.recomputeDerived();
        break;

      case ActionTypes.ASSIGNMENT_SUBMIT_PENDING:
        this._assignmentState = { ...this._assignmentState, isLoading: true };
        break;
      case ActionTypes.ASSIGNMENT_SUBMIT_SUCCESS:
        this._assignmentState = { isAccepted: true, isLoading: false };
        break;
      case ActionTypes.ASSIGNMENT_SUBMIT_FAIL:
        this._assignmentState = { ...this._assignmentState, isLoading: false };
        break;
      case ActionTypes.RESET_ASSIGNMENT:
        this._assignmentState = { isAccepted: false, isLoading: false };
        break;

      default:
        return;
    }
    this.emitChange();
  }

  getInvoiceState(): InvoiceStoreState { return this._invoiceState; }
  getAssignmentState(): AssignmentStoreState { return this._assignmentState; }

  addListener(listener: Listener) { this.listeners.add(listener); }
  removeListener(listener: Listener) { this.listeners.delete(listener); }
  private emitChange() { this.listeners.forEach((l) => l()); }
}

export const factorStore = new FactorStore();
