/**
 * Claves de traducción agrupadas por sección del administrador.
 * Las categorías y los estados se indexan por los valores utilizados por la API.
 */
export const TRANSLATION_KEYS = {
  language: 'language',
  login: {
    title: 'login.title',
    email: 'login.email',
    password: 'login.password',
    submit: 'login.submit',
  },
  navigation: {
    add: 'navigation.add',
    list: 'navigation.list',
    orders: 'navigation.orders',
    logout: 'navigation.logout',
  },
  product: {
    name: 'product.name',
    description: 'product.description',
    placeholder: 'product.placeholder',
    category: 'product.category',
    image: 'product.image',
    sizes: 'product.sizes',
    size: 'product.size',
    price: 'product.price',
    addSize: 'product.addSize',
    removeSize: 'product.removeSize',
    popular: 'product.popular',
    submit: 'product.submit',
    remove: 'product.remove',
  },
  list: {
    image: 'list.image',
    name: 'list.name',
    category: 'list.category',
    price: 'list.price',
    remove: 'list.remove',
  },
  categories: {
    Curry: 'categories.Curry',
    Pizza: 'categories.Pizza',
    Rice: 'categories.Rice',
    Deserts: 'categories.Deserts',
    Drinks: 'categories.Drinks',
    Fruits: 'categories.Fruits',
  },
  orders: {
    items: 'orders.items',
    name: 'orders.name',
    address: 'orders.address',
    total: 'orders.total',
    method: 'orders.method',
    payment: 'orders.payment',
    done: 'orders.done',
    pending: 'orders.pending',
    date: 'orders.date',
    price: 'orders.price',
    status: 'orders.status',
  },
  statuses: {
    'Order Placed': 'statuses.Order Placed',
    Packing: 'statuses.Packing',
    Shipped: 'statuses.Shipped',
    'Out for Delivery': 'statuses.Out for Delivery',
    Delivered: 'statuses.Delivered',
  },
  messages: {
    productAdded: 'messages.productAdded',
    productRemoved: 'messages.productRemoved',
  },
  errors: {
    credentials: 'errors.credentials',
    unauthorized: 'errors.unauthorized',
    network: 'errors.network',
    request: 'errors.request',
  },
}
