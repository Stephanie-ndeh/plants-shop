import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    layout?: 'default' | 'checkout'
    title: string
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomeView.vue'),
    meta: { layout: 'default', title: 'Understory Rarities — Rare & Exotic Plants' },
  },
  {
    path: '/shop/:categorySlug?',
    name: 'shop',
    component: () => import('@/pages/ShopView.vue'),
    meta: { layout: 'default', title: 'Shop — Understory Rarities' },
  },
  {
    path: '/product/:slug',
    name: 'product-detail',
    component: () => import('@/pages/ProductDetailView.vue'),
    meta: { layout: 'default', title: 'Understory Rarities' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/AboutView.vue'),
    meta: { layout: 'default', title: 'About — Understory Rarities' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactView.vue'),
    meta: { layout: 'default', title: 'Contact Us — Understory Rarities' },
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/pages/FaqView.vue'),
    meta: { layout: 'default', title: 'FAQ — Understory Rarities' },
  },
  {
    path: '/order-payment',
    name: 'order-payment-info',
    component: () => import('@/pages/OrderPaymentInfoView.vue'),
    meta: { layout: 'default', title: 'Order & Payment — Understory Rarities' },
  },
  {
    path: '/shipping-policy',
    name: 'shipping-policy',
    component: () => import('@/pages/ShippingPolicyView.vue'),
    meta: { layout: 'default', title: 'Shipping Policy — Understory Rarities' },
  },
  {
    path: '/privacy-policy',
    name: 'privacy-policy',
    component: () => import('@/pages/PrivacyPolicyView.vue'),
    meta: { layout: 'default', title: 'Privacy Policy — Understory Rarities' },
  },
  {
    path: '/refund-returns-policy',
    name: 'refund-returns-policy',
    component: () => import('@/pages/RefundReturnsPolicyView.vue'),
    meta: { layout: 'default', title: 'Refund & Returns Policy — Understory Rarities' },
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/pages/CartView.vue'),
    meta: { layout: 'default', title: 'Your Cart — Understory Rarities' },
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/pages/CheckoutView.vue'),
    meta: { layout: 'checkout', title: 'Checkout — Understory Rarities' },
  },
  {
    path: '/order-confirmation',
    name: 'order-confirmation',
    component: () => import('@/pages/OrderConfirmationView.vue'),
    meta: { layout: 'checkout', title: 'Order Confirmed — Understory Rarities' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundView.vue'),
    meta: { layout: 'default', title: 'Page Not Found — Understory Rarities' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  document.title = to.meta.title
})

export default router
