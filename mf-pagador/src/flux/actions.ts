import { AppDispatcher } from "./dispatcher";
import { ActionTypes } from "./actionTypes";

export const PayerActions = {
  selectNotification: (id: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.SELECT_PAYER_NOTIFICATION, payload: id });
  },
  clearNotification: () => {
    AppDispatcher.dispatch({ type: ActionTypes.CLEAR_PAYER_NOTIFICATION });
  },
  opPending: () => {
    AppDispatcher.dispatch({ type: ActionTypes.PAYER_OP_PENDING });
  },
  opReset: () => {
    AppDispatcher.dispatch({ type: ActionTypes.PAYER_OP_RESET });
  },
  ackSuccess: (notificationId: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.PAYER_ACK_SUCCESS, payload: notificationId });
  },
  paySuccess: (notificationId: string) => {
    AppDispatcher.dispatch({ type: ActionTypes.PAYER_PAY_SUCCESS, payload: notificationId });
  },
};
