import { useTranslation } from "react-i18next";
import { TfiPackage } from "react-icons/tfi";
import { CURRENCY, ORDER_STATUSES } from "../constants/app";
import { TRANSLATION_KEYS } from "../constants/translationKeys";
import { useOrders } from "../hooks/useOrders";

/**
 * Presenta los pedidos y permite actualizar su estado.
 * @param {object} props Propiedades de la página.
 * @param {string} props.token Token administrativo.
 * @returns {import('react').ReactElement} Lista de pedidos.
 */
export default function Orders({ token }) {
  const { t, i18n } = useTranslation();

  const { orders, updateStatus } = useOrders(token);

  const keys = TRANSLATION_KEYS.orders;

  return (
    <div className="px-2 sm:px-8 py-12 h-screen">
      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[0.5fr_2fr_1fr_0.5fr_1fr] gap-4 items-start p-3 text-gray-700 bg-light rounded-lg"
          >
            <div className="hidden xl:block rounded-lg h-20 w-20 p-6 bg-deep">
              <TfiPackage className="text-3xl text-secondary" />
            </div>
            <div>
              <div className="flex items-start gap-1">
                <div className="medium-14">{t(keys.items)}:</div>
                <div className="flex flex-col relative top-0.5">
                  {order.items.map((item, index) => (
                    <p key={index}>
                      {item.name} x {item.quantity}{" "}
                      <span>&quot;{item.size}&quot;</span>
                      {index < order.items.length - 1 ? " ," : ""}
                    </p>
                  ))}
                </div>
              </div>
              <p>
                <span className="text-tertiary medium-14">
                  {t(keys.name)}:{" "}
                </span>
                {order.address.firstName} {order.address.lastName}
              </p>
              <p>
                <span className="text-tertiary medium-14">
                  {t(keys.address)}:{" "}
                </span>
                <span>{order.address.street}, </span>
                <span>
                  {order.address.city}, {order.address.state},{" "}
                  {order.address.country}, {order.address.zipcode}
                </span>
              </p>
              <p>{order.address.phone}</p>
            </div>
            <div>
              <p>
                <span className="text-tertiary medium-14">
                  {t(keys.total)}:{" "}
                </span>
                {order.items.length}
              </p>
              <p>
                <span className="text-tertiary medium-14">
                  {t(keys.method)}:{" "}
                </span>
                {order.paymentMethod}
              </p>
              <p>
                <span className="text-tertiary medium-14">
                  {t(keys.payment)}:{" "}
                </span>
                {t(order.payment ? keys.done : keys.pending)}
              </p>
              <p>
                <span className="text-tertiary medium-14">
                  {t(keys.date)}:{" "}
                </span>
                {new Date(order.date).toLocaleDateString(i18n.resolvedLanguage)}
              </p>
            </div>
            <p>
              <span className="text-tertiary medium-14">{t(keys.price)}: </span>
              {CURRENCY}
              {order.amount}
            </p>
            <select
              onChange={(e) => updateStatus(order._id, e.target.value)}
              value={order.status}
              aria-label={t(keys.status)}
              className="p-1 ring-1 ring-slate-900/5 rounded-sm max-w-36 bg-deep text-xs font-semibold"
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {t(TRANSLATION_KEYS.statuses[status])}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
