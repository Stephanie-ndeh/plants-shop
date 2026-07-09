<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Leaf } from 'lucide-vue-next'
import NewsletterSection from './NewsletterSection.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border bg-surface-sunken">
    <NewsletterSection />

    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
      <div class="md:col-span-2">
        <RouterLink
          :to="{ name: 'home' }"
          class="flex items-center gap-2 font-heading text-lg font-semibold text-brand-primary"
        >
          <Leaf class="h-5 w-5" />
          <span>Understory Rarities</span>
        </RouterLink>
        <p class="mt-3 max-w-sm text-sm text-text-muted">
          Rare and exotic ornamental plants, hand-selected and shipped worldwide.
        </p>
      </div>

      <div>
        <h3 class="font-heading text-sm font-semibold text-text-primary">
          {{ t('footer.quickLinksTitle') }}
        </h3>
        <ul class="mt-3 flex flex-col gap-2 text-sm text-text-muted">
          <li>
            <RouterLink class="hover:text-brand-primary" :to="{ name: 'about' }">{{
              t('nav.about')
            }}</RouterLink>
          </li>
          <li>
            <RouterLink class="hover:text-brand-primary" :to="{ name: 'faq' }">{{
              t('footer.faq')
            }}</RouterLink>
          </li>
          <li>
            <RouterLink class="hover:text-brand-primary" :to="{ name: 'contact' }">{{
              t('nav.contact')
            }}</RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-heading text-sm font-semibold text-text-primary">
          {{ t('footer.helpTitle') }}
        </h3>
        <ul class="mt-3 flex flex-col gap-2 text-sm text-text-muted">
          <li>
            <RouterLink class="hover:text-brand-primary" :to="{ name: 'shipping-policy' }">{{
              t('footer.shippingPolicy')
            }}</RouterLink>
          </li>
          <li>
            <RouterLink class="hover:text-brand-primary" :to="{ name: 'privacy-policy' }">{{
              t('footer.privacyPolicy')
            }}</RouterLink>
          </li>
          <li>
            <RouterLink class="hover:text-brand-primary" :to="{ name: 'refund-returns-policy' }">{{
              t('footer.refundPolicy')
            }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-border py-4 text-center text-xs text-text-muted">
      {{ t('footer.rights', { year }) }}
    </div>
  </footer>
</template>
