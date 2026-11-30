export const businessPhone = '+919623013332'
export const formattedPhone = '+91 96230 13332'
export const businessAddress = 'Sr. No. 69/2/5/8, Jain Mandir, Payatha Road, near Janseva Mitramandal, Santosh Nagar, Katraj, Pune City, Pune, Maharashtra 411046'
export const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(businessAddress)}`

export function whatsappHref(message = 'Hello Balaji Enterprises, I would like to make an enquiry.') {
  return `https://wa.me/${businessPhone.replace('+', '')}?text=${encodeURIComponent(message)}`
}
