/** Build a WhatsApp draft without sending it or storing the enquiry. */
export function buildWhatsAppEnquiryUrl(destination: string, form: FormData): string {
  const value = (field: string) => String(form.get(field) ?? '').trim();
  const message = [
    'Hello ZEKRO, I would like to enquire about my project.',
    '',
    '*Project enquiry*',
    `Name: ${value('name')}`,
    ...(value('company') ? [`Company: ${value('company')}`] : []),
    `Phone: ${value('phone')}`,
    `Email: ${value('email')}`,
    `Project location: ${value('location')}`,
    `Product category: ${value('category')}`,
    `Project type: ${value('projectType')}`,
    '',
    '*Project details*',
    value('message'),
  ].join('\n');
  return `${destination}?text=${encodeURIComponent(message)}`;
}
