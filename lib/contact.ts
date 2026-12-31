export const site = {
  name: 'Beauty & Makeup at Home',
  shortName: 'Beauty & Makeup',
  tagline: 'At home · Yamunanagar',
  area: 'Yamunanagar',
}

export const contact = {
  whatsappNumber: '919306283800',
  primaryPhone: { display: '+91 9306283800', href: 'tel:+919306283800' },
  alternatePhone: { display: '+91 8708900937', href: 'tel:+918708900937' },
}

export function whatsappUrl(service?: string) {
  const message = service
    ? `Hello! I would like to enquire about ${service} at home in Yamunanagar. Could you please share availability and confirm the price? My preferred date and area are: `
    : 'Hello! I would like to enquire about beauty or makeup services at home in Yamunanagar. Could you please help me with availability and pricing?'
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}
