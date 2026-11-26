import { useTranslation } from "react-i18next";
import { TbTrash } from "react-icons/tb";
import { CURRENCY } from "../constants/app";
import { TRANSLATION_KEYS } from "../constants/translationKeys";
import { useProducts } from "../hooks/useProducts";

/**
 * Muestra el catálogo administrativo y permite eliminar productos.
 * @param {object} props Propiedades de la página.
 * @param {string} props.token Token administrativo.
 * @returns {import('react').ReactElement} Lista de productos.
 */
export default function List({ token }) {
  const { t } = useTranslation();

  const { products, remove } = useProducts(token);

  const keys = TRANSLATION_KEYS.list;

  return (
    <div className="px-2 sm:px-8 py-12 h-screen">
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 bg-light bold-14 sm:bold-15 mb-3 rounded-sm">
          {[keys.image, keys.name, keys.category, keys.price, keys.remove].map(
            (key) => (
              <h5 key={key}>{t(key)}</h5>
            ),
          )}
        </div>
        {products.map((item) => (
          <div
            key={item._id}
            className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 p-1 bg-light rounded-xl"
          >
            <img src={item.image} alt={item.name} className="w-12 rounded-lg" />
            <h5 className="text-sm font-semibold">{item.name}</h5>
            <p className="font-semibold">
              {Object.prototype.hasOwnProperty.call(
                TRANSLATION_KEYS.categories,
                item.category,
              )
                ? t(TRANSLATION_KEYS.categories[item.category], {
                    defaultValue: item.category,
                  })
                : item.category}
            </p>
            <div className="text-sm font-semibold">
              {CURRENCY}
              {Object.values(item.price)[0]}
            </div>
            <div>
              <button
                type="button"
                onClick={() => remove(item._id)}
                aria-label={t(TRANSLATION_KEYS.product.remove)}
              >
                <TbTrash className="text-right md:text-center cursor-pointer text-lg" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
