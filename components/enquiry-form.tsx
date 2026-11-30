"use client"

import { useState, type FormEvent } from 'react'
import { ArrowRight, Paperclip } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { whatsappHref } from '@/components/site-data'

type EnquiryFormProps = {
  variant: 'contact' | 'quote'
}

const categories = [
  'Industrial Lubricants',
  'Industrial Pumps',
  'Solenoid Valves',
  'Pneumatic Products',
  'Flow & Water Meters',
  'Industrial Fittings',
  'Fasteners & T-Bolts',
  'Engineering Hardware',
  'Other / Not sure',
]

export function EnquiryForm({ variant }: EnquiryFormProps) {
  const isQuote = variant === 'quote'
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const file = values.get('attachment')
    if (file instanceof File && file.size > 10 * 1024 * 1024) {
      setStatus('Please choose a file smaller than 10 MB.')
      return
    }
    const attachment = file instanceof File && file.size > 0 ? `\nAttachment to send separately: ${file.name}` : ''
    const fields = isQuote
      ? [
          `Name: ${values.get('name')}`,
          `Company: ${values.get('company') || 'Not provided'}`,
          `Phone: ${values.get('phone')}`,
          `Email: ${values.get('email')}`,
          `Product / category: ${values.get('category')}`,
          `Quantity required: ${values.get('quantity') || 'Not specified'}`,
          `Technical requirements: ${values.get('requirements') || 'Not provided'}`,
          `Message: ${values.get('message') || 'Not provided'}`,
        ]
      : [
          `Name: ${values.get('name')}`,
          `Company: ${values.get('company') || 'Not provided'}`,
          `Phone: ${values.get('phone')}`,
          `Email: ${values.get('email')}`,
          `Subject: ${values.get('subject') || 'General enquiry'}`,
          `Message: ${values.get('message')}`,
        ]

    const popup = window.open(whatsappHref(`Hello Balaji Enterprises, ${isQuote ? 'I would like to request a quotation.' : 'I have an enquiry.'}\n\n${fields.join('\n')}${attachment}`), '_blank', 'noopener,noreferrer')
    if (popup) form.reset()
    setStatus(attachment
      ? 'Your WhatsApp message is ready. Attach the selected file in WhatsApp before sending.'
      : 'Your WhatsApp message is ready to review and send.')
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <FieldGroup className="form-grid">
        <Field>
          <FieldLabel htmlFor={`${variant}-name`}>Your name <span className="required-mark">*</span></FieldLabel>
          <Input id={`${variant}-name`} name="name" autoComplete="name" required />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${variant}-company`}>Company name</FieldLabel>
          <Input id={`${variant}-company`} name="company" autoComplete="organization" />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${variant}-phone`}>Phone number <span className="required-mark">*</span></FieldLabel>
          <Input id={`${variant}-phone`} name="phone" type="tel" autoComplete="tel" placeholder="+91" required />
        </Field>
        <Field>
          <FieldLabel htmlFor={`${variant}-email`}>Email <span className="required-mark">*</span></FieldLabel>
          <Input id={`${variant}-email`} name="email" type="email" autoComplete="email" required />
        </Field>
        {isQuote ? (
          <>
            <Field className="form-field-category">
              <FieldLabel htmlFor="quote-category">Product / category <span className="required-mark">*</span></FieldLabel>
              <select className="form-control" id="quote-category" name="category" defaultValue="" required>
                <option value="" disabled>Select a product or category</option>
                {categories.map((category) => <option value={category} key={category}>{category}</option>)}
              </select>
            </Field>
            <Field>
              <FieldLabel htmlFor="quote-quantity">Quantity required</FieldLabel>
              <Input id="quote-quantity" name="quantity" placeholder="e.g. 20 nos, 5 drums" />
            </Field>
            <Field className="form-field-full">
              <FieldLabel htmlFor="quote-requirements">Technical requirements</FieldLabel>
              <Textarea id="quote-requirements" name="requirements" placeholder="Size, rating, material, media, pressure, model number, etc." rows={4} />
            </Field>
            <Field className="form-field-full">
              <FieldLabel htmlFor="quote-message">Message</FieldLabel>
              <Textarea id="quote-message" name="message" rows={4} />
            </Field>
            <Field className="form-field-full">
              <FieldLabel htmlFor="quote-attachment"><span className="attachment-label"><Paperclip size={15} /> Attachment <span className="optional-note">(optional — drawing, BOM, photo or specification)</span></span></FieldLabel>
              <Input className="file-control" id="quote-attachment" name="attachment" type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx" aria-describedby="attachment-note" />
              <FieldDescription id="attachment-note">Maximum 10 MB. The file will need to be attached in WhatsApp before sending.</FieldDescription>
            </Field>
          </>
        ) : (
          <>
            <Field className="form-field-full">
              <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
              <Input id="contact-subject" name="subject" />
            </Field>
            <Field className="form-field-full">
              <FieldLabel htmlFor="contact-message">Message <span className="required-mark">*</span></FieldLabel>
              <Textarea id="contact-message" name="message" rows={4} required />
            </Field>
          </>
        )}
      </FieldGroup>
      <p className="form-disclosure">Submitting opens WhatsApp with your details so you can review and send the message. We do not store this form.</p>
      <Button className="form-submit" type="submit" size="lg">{isQuote ? 'Submit quotation request' : 'Send enquiry'} <ArrowRight data-icon="inline-end" /></Button>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  )
}
