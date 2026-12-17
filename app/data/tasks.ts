// Task shortcuts shown on the home page ("Most requested"). Each one leads to
// a concrete service or contact page; the services page resolves the `focus`
// query parameter so the relevant card is highlighted.
import type { Component } from 'vue'
import { FileBadge, FileWarning, Mail, SearchCheck, ShieldCheck, Truck } from '@lucide/vue'

export interface Task {
  id: string
  /** i18n key for the label. */
  labelKey: string
  /** i18n key for the one-line explanation. */
  descriptionKey: string
  icon: Component
  /** Internal route. */
  to: string
}

export const tasks: Task[] = [
  {
    id: 'verify',
    labelKey: 'home.tasks.verify.label',
    descriptionKey: 'home.tasks.verify.description',
    icon: SearchCheck,
    to: '/services?focus=pkd',
  },
  {
    id: 'lost',
    labelKey: 'home.tasks.lost.label',
    descriptionKey: 'home.tasks.lost.description',
    icon: FileWarning,
    to: '/services?focus=sltd',
  },
  {
    id: 'dsc',
    labelKey: 'home.tasks.dsc.label',
    descriptionKey: 'home.tasks.dsc.description',
    icon: FileBadge,
    to: '/services?focus=dsc',
  },
  {
    id: 'delivery',
    labelKey: 'home.tasks.delivery.label',
    descriptionKey: 'home.tasks.delivery.description',
    icon: Truck,
    to: '/services?focus=card-delivery',
  },
  {
    id: 'csca',
    labelKey: 'home.tasks.csca.label',
    descriptionKey: 'home.tasks.csca.description',
    icon: ShieldCheck,
    to: '/services?focus=csca',
  },
  {
    id: 'contact',
    labelKey: 'home.tasks.contact.label',
    descriptionKey: 'home.tasks.contact.description',
    icon: Mail,
    to: '/contact',
  },
]
