import { AppDispatcher, FluxAction } from "./dispatcher";
import { ActionTypes } from "./actionTypes";

export interface PayerNotification {
  id: string;
  invoiceId: string;
  provider: string;
  factor: string;
  amount: number;
  dueDate: string;
  status: "pending_ack" | "acknowledged" | "paid";
  message: string;
}

export interface PayerStoreState {
  notifications: PayerNotification[];
  selectedNotificationId: string | null;
  isConfirming: boolean;
  isLoading: boolean;
}

type Listener = () => void;

class PayerStore {
  private _state: PayerStoreState;
  private listeners: Set<Listener> = new Set();

  constructor() {
    this._state = {
      notifications: [
        { id: "N-01", invoiceId: "FE-01", provider: "TechCorp S.A.S", factor: "Banco Factoring XYZ S.A.", amount: 10000000, dueDate: "2026-04-14", status: "pending_ack", message: "Se ha cedido la factura FE-01 al factor Banco Factoring XYZ S.A. Debe confirmar la recepción." },
        { id: "N-02", invoiceId: "FE-04", provider: "Comercial Sur", factor: "FinCapital S.A.", amount: 2000000, dueDate: "2026-04-09", status: "acknowledged", message: "Cesión confirmada. El pago debe realizarse al factor FinCapital S.A. antes del vencimiento." },
        { id: "N-03", invoiceId: "FE-05", provider: "Logística Express", factor: "Banco Factoring XYZ S.A.", amount: 8500000, dueDate: "2026-04-21", status: "paid", message: "Pago confirmado exitosamente al factor." },
      ],
      selectedNotificationId: null,
      isConfirming: false,
      isLoading: false,
    };

    AppDispatcher.register("payerStore", this.handleAction.bind(this));
  }

  private handleAction(action: FluxAction) {
    switch (action.type) {
      case ActionTypes.SELECT_PAYER_NOTIFICATION:
        this._state = { ...this._state, selectedNotificationId: action.payload };
        break;
      case ActionTypes.CLEAR_PAYER_NOTIFICATION:
        this._state = { ...this._state, selectedNotificationId: null };
        break;
      case ActionTypes.PAYER_OP_PENDING:
        this._state = { ...this._state, isLoading: true };
        break;
      case ActionTypes.PAYER_OP_RESET:
        this._state = { ...this._state, isLoading: false };
        break;
      case ActionTypes.PAYER_ACK_SUCCESS: {
        const id = action.payload as string;
        const notifications = this._state.notifications.map((n) =>
          n.id === id
            ? { ...n, status: "acknowledged" as const, message: "Cesión confirmada. El pago debe realizarse al factor antes del vencimiento." }
            : n
        );
        this._state = { ...this._state, notifications, isLoading: false };
        break;
      }
      case ActionTypes.PAYER_PAY_SUCCESS: {
        const id = action.payload as string;
        const notifications = this._state.notifications.map((n) =>
          n.id === id
            ? { ...n, status: "paid" as const, message: "Pago confirmado exitosamente al factor." }
            : n
        );
        this._state = { ...this._state, notifications, isLoading: false };
        break;
      }
      default:
        return;
    }
    this.emitChange();
  }

  getState(): PayerStoreState { return this._state; }
  addListener(listener: Listener) { this.listeners.add(listener); }
  removeListener(listener: Listener) { this.listeners.delete(listener); }
  private emitChange() { this.listeners.forEach((l) => l()); }
}

export const payerStore = new PayerStore();
