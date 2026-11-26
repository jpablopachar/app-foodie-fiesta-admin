import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaSquarePlus } from "react-icons/fa6";
import { MdFactCheck } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { FaListAlt } from "react-icons/fa";
import { ROUTES } from "../constants/app";
import { TRANSLATION_KEYS } from "../constants/translationKeys";

/**
 * Proporciona la navegación y el cierre de sesión del administrador.
 * @param {object} props Propiedades del componente.
 * @param {function(string): void} props.setToken Actualiza la sesión.
 * @returns Navegación administrativa.
 */
export default function Sidebar({ setToken }) {
  const { t } = useTranslation();

  const keys = TRANSLATION_KEYS.navigation;

  const linkClass = ({ isActive }) =>
    isActive
      ? "active-link"
      : "flexStart gap-x-2 sm:pl-12 p-5 medium-15 cursor-pointer h-10 rounded-xl ";

  return (
    <div className="max-sm:flexCenter max-xs:pb-3 rounded-sm bg-light pb-3 sm:w-1/5 sm:min-h-screen">
      <div className="flex flex-col gap-y-6 max-sm:items-center sm:flex-col pt-4 sm:pt-14">
        <div className="bold-24 flex-1 hidden sm:flex md:pl-[15%]">
          <span className="inline-flex">
            <span className="inline-flex items-center justify-center p-2 h-8 w-8 bg-secondary text-white rotate-[-31deg] rounded-full">
              F
            </span>
            ood
          </span>
          essa
        </div>
        <div className="flex sm:flex-col gap-x-5 gap-y-8 sm:pt-10">
          <NavLink
            to={ROUTES.ADD}
            className={linkClass}
            aria-label={t(keys.add)}
          >
            <FaSquarePlus />
            <div className="hidden lg:flex">{t(keys.add)}</div>
          </NavLink>
          <NavLink
            to={ROUTES.LIST}
            className={linkClass}
            aria-label={t(keys.list)}
          >
            <FaListAlt />
            <div className="hidden lg:flex">{t(keys.list)}</div>
          </NavLink>
          <NavLink
            to={ROUTES.ORDERS}
            className={linkClass}
            aria-label={t(keys.orders)}
          >
            <MdFactCheck />
            <div className="hidden lg:flex">{t(keys.orders)}</div>
          </NavLink>
          <div className="max-sm:ml-5 sm:mt-72">
            <button
              onClick={() => setToken("")}
              aria-label={t(keys.logout)}
              className="flexStart gap-x-2 sm:pl-12 p-5 medium-15 cursor-pointer h-10 rounded-xl text-red-500"
            >
              <BiLogOut className="text-lg" />
              <div className="hidden lg:flex">{t(keys.logout)}</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
