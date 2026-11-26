import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import { CATEGORIES } from '../constants/app'
import { TRANSLATION_KEYS } from '../constants/translationKeys'
import { addProduct } from '../services/adminService'
import { notifyError } from '../utils/notifications'

/**
 * Administra el formulario, la vista previa y el envío de productos.
 * @param {string} token Token administrativo.
 * @returns {object} Estado y acciones del formulario.
 */
export function useProductForm(token) {
  const { t } = useTranslation()
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [prices, setPrices] = useState([])
  const [category, setCategory] = useState(CATEGORIES[0])
  const [popular, setPopular] = useState(false)
  const [imageInputKey, setImageInputKey] = useState(0)

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview) }, [preview])

  /** Selecciona la imagen y prepara una vista previa temporal. */
  const changeImage = (event) => {
    const file = event.target.files[0] || null
    setImage(file)
    setPreview(file ? URL.createObjectURL(file) : '')
  }
  /** Agrega una nueva fila de tamaño y precio. */
  const addSize = () => setPrices((current) => [...current, { size: '', price: '' }])
  /** Elimina la fila indicada. */
  const removeSize = (index) => setPrices((current) => current.filter((_, i) => i !== index))
  /** Actualiza el tamaño o precio de la fila indicada. */
  const changeSize = (index, field, value) => setPrices((current) =>
    current.map((item, i) => i === index
      ? { ...item, [field]: field === 'size' ? value.toUpperCase() : value }
      : item),
  )
  /** Envía los datos en el formato multipart esperado por el servidor. */
  const submit = async (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append('name', name)
    formData.append('description', description)
    formData.append('prices', JSON.stringify(prices))
    formData.append('category', category)
    formData.append('popular', popular)
    if (image) formData.append('image', image)
    try {
      await addProduct(formData, token)
      toast.success(t(TRANSLATION_KEYS.messages.productAdded))
      setName('')
      setDescription('')
      setPrices([])
      setImage(null)
      setPreview('')
      setPopular(false)
      setImageInputKey((current) => current + 1)
    } catch (error) {
      notifyError(error)
    }
  }
  return {
    name, setName, description, setDescription, prices, category, setCategory,
    popular, setPopular, preview, imageInputKey, changeImage, addSize, removeSize,
    changeSize, submit,
  }
}
