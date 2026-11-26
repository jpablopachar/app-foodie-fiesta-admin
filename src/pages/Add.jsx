import { useTranslation } from "react-i18next";
import { TbTrash } from "react-icons/tb";
import { FaPlus } from "react-icons/fa6";
import uploadIcon from "../assets/upload_icon.png";
import { CATEGORIES } from "../constants/app";
import { TRANSLATION_KEYS } from "../constants/translationKeys";
import { useProductForm } from "../hooks/useProductForm";

/**
 * Presenta el formulario de creación de productos.
 * @param {object} props Propiedades de la página.
 * @param {string} props.token Token administrativo.
 * @returns {import('react').ReactElement} Formulario de producto.
 */
export default function Add({ token }) {
  const { t } = useTranslation();

  const form = useProductForm(token);

  const keys = TRANSLATION_KEYS.product;

  return (
    <div className="px-2 sm:px-8 py-12 h-screen">
      <form
        onSubmit={form.submit}
        className="flex flex-col gap-y-3 medium-14 lg:w-194.25"
      >
        <div className="w-full">
          <label htmlFor="product-name" className="h5">
            {t(keys.name)}
          </label>
          <input
            id="product-name"
            onChange={(e) => form.setName(e.target.value)}
            value={form.name}
            type="text"
            placeholder={t(keys.placeholder)}
            className="px-3 py-1.5 ring-1 ring-slate-900/10 rounded-sm bg-light mt-1 w-full max-w-lg"
          />
        </div>
        <div className="w-full">
          <label htmlFor="product-description" className="h5">
            {t(keys.description)}
          </label>
          <textarea
            id="product-description"
            onChange={(e) => form.setDescription(e.target.value)}
            value={form.description}
            rows={5}
            placeholder={t(keys.placeholder)}
            className="px-3 py-1.5 ring-1 ring-slate-900/10 rounded-sm bg-light mt-1 w-full max-w-lg"
          />
        </div>
        <div className="flex items-end gap-x-6">
          <div>
            <label htmlFor="product-category" className="h5">
              {t(keys.category)}
            </label>
            <select
              id="product-category"
              onChange={(e) => form.setCategory(e.target.value)}
              value={form.category}
              className="px-3 py-2 ring-1 ring-slate-900/10 rounded-sm bg-light mt-1 sm:w-full text-gray-30"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {t(TRANSLATION_KEYS.categories[category])}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <label htmlFor="image">
              <img
                src={form.preview || uploadIcon}
                alt={t(keys.image)}
                className="w-14 h-14 aspect-square object-cover ring-1 ring-slate-900/5 bg-light rounded-lg"
              />
              <input
                key={form.imageInputKey}
                onChange={form.changeImage}
                type="file"
                name="image"
                id="image"
                hidden
              />
            </label>
          </div>
        </div>
        <div>
          <h5 className="h5">{t(keys.sizes)}</h5>
          {form.prices.map((item, index) => (
            <div key={index} className="flex items-end gap-4 mt-2">
              <input
                onChange={(e) => form.changeSize(index, "size", e.target.value)}
                value={item.size}
                type="text"
                aria-label={t(keys.size)}
                placeholder="(S,M,L)"
                className="px-3 py-2 ring-1 ring-slate-900/10 rounded-sm bg-light w-20"
              />
              <input
                onChange={(e) =>
                  form.changeSize(index, "price", e.target.value)
                }
                value={item.price}
                type="number"
                aria-label={t(keys.price)}
                placeholder={t(keys.price)}
                min={0}
                className="px-3 py-2 ring-1 ring-slate-900/10 rounded-sm bg-light w-20"
              />
              <button
                onClick={() => form.removeSize(index)}
                type="button"
                aria-label={t(keys.removeSize)}
                className="text-red-500 p-2! text-xl"
              >
                <TbTrash />
              </button>
            </div>
          ))}
          <button
            onClick={form.addSize}
            type="button"
            className="btn-secondary rounded-sm! text-xs! flexCenter gap-x-2 mt-4 px-3! py-1!"
          >
            <FaPlus /> {t(keys.addSize)}
          </button>
        </div>
        <div className="flexStart gap-2 my-2">
          <input
            onChange={(e) => form.setPopular(e.target.checked)}
            type="checkbox"
            checked={form.popular}
            id="popular"
          />
          <label htmlFor="popular" className="cursor-pointer">
            {t(keys.popular)}
          </label>
        </div>
        <button
          type="submit"
          className="btn-dark rounded-sm! mt-3 max-w-44 sm:w-full"
        >
          {t(keys.submit)}
        </button>
      </form>
    </div>
  );
}
