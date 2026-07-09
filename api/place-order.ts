import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'
import type {
  BillingShippingDetails,
  CartItem,
  Order,
  PaymentMethod,
  ShippingMethod,
} from '../src/types'

interface PlaceOrderPayload {
  items: CartItem[]
  billing: BillingShippingDetails
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  discount: number
  total: number
}

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM_EMAIL = process.env.ORDER_FROM_EMAIL ?? 'onboarding@resend.dev'
const NOTIFICATION_EMAIL = process.env.ORDER_NOTIFICATION_EMAIL

function formatUSD(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

function isValidPayload(body: unknown): body is PlaceOrderPayload {
  const payload = body as Partial<PlaceOrderPayload> | null
  return Boolean(
    payload &&
    Array.isArray(payload.items) &&
    payload.items.length > 0 &&
    payload.billing?.email &&
    payload.shippingMethod &&
    payload.paymentMethod &&
    typeof payload.total === 'number',
  )
}

function renderOrderEmailHtml(payload: PlaceOrderPayload, orderId: string) {
  const itemRows = payload.items
    .map(
      (item) => `
        <tr>
          <td style="padding:8px 0;">${item.name} (${item.variantLabel}) × ${item.quantity}</td>
          <td style="padding:8px 0; text-align:right;">${formatUSD(item.unitPrice * item.quantity)}</td>
        </tr>`,
    )
    .join('')

  return `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; color: #1c1c1a;">
      <h2>Order ${orderId}</h2>
      <table style="width:100%; border-collapse: collapse;">${itemRows}</table>
      <hr style="border: none; border-top: 1px solid #e2dccc; margin: 16px 0;" />
      <p>Subtotal: ${formatUSD(payload.subtotal)}</p>
      ${payload.discount > 0 ? `<p>Discount: −${formatUSD(payload.discount)}</p>` : ''}
      <p>Shipping (${payload.shippingMethod}): ${formatUSD(payload.shipping)}</p>
      <p><strong>Total: ${formatUSD(payload.total)}</strong></p>
      <hr style="border: none; border-top: 1px solid #e2dccc; margin: 16px 0;" />
      <p>
        Shipping to:<br />
        ${payload.billing.fullName}<br />
        ${payload.billing.address}<br />
        ${payload.billing.city}, ${payload.billing.state} ${payload.billing.zip}<br />
        ${payload.billing.country}
      </p>
      <p>
        Email: ${payload.billing.email}<br />
        Phone: ${payload.billing.phone}
      </p>
      <p>Payment method: ${payload.paymentMethod}</p>
    </div>
  `
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  if (!isValidPayload(req.body)) {
    res.status(400).json({ error: 'Invalid order payload' })
    return
  }

  const payload = req.body
  const orderId = `ORD-${Date.now().toString().slice(-8)}`
  const createdAt = new Date().toISOString()
  const emailHtml = renderOrderEmailHtml(payload, orderId)

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: payload.billing.email,
      subject: `Your order ${orderId} is confirmed`,
      html: emailHtml,
    })
    if (error) console.error('Failed to send buyer confirmation email', error)
  } catch (error) {
    console.error('Failed to send buyer confirmation email', error)
  }

  if (NOTIFICATION_EMAIL) {
    try {
      const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: NOTIFICATION_EMAIL,
        subject: `New order ${orderId}`,
        html: emailHtml,
      })
      if (error) console.error('Failed to send order notification email', error)
    } catch (error) {
      console.error('Failed to send order notification email', error)
    }
  }

  const order: Order = { id: orderId, createdAt, ...payload }
  res.status(200).json(order)
}
