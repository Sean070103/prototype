// Email service for automated notifications
export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text?: string
}

export class EmailService {
  static async sendEmail(template: EmailTemplate): Promise<boolean> {
    try {
      // TODO: Integrate with actual email service (SendGrid, Resend, etc.)
      console.log(`[v0] Sending email to ${template.to}: ${template.subject}`)

      // Mock email sending
      await new Promise((resolve) => setTimeout(resolve, 100))

      return true
    } catch (error) {
      console.error("[v0] Failed to send email:", error)
      return false
    }
  }

  static generateOrderConfirmationEmail(orderData: {
    customerName: string
    customerEmail: string
    productName: string
    totalAmount: number
    orderId: string
    partnerCompany: string
    partnerContact: string
  }): EmailTemplate {
    return {
      to: orderData.customerEmail,
      subject: `Order Confirmation - ${orderData.productName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ea580c;">Order Confirmed!</h2>
          <p>Hi ${orderData.customerName},</p>
          <p>Thank you for your order. We've received your payment and ${orderData.partnerContact} from ${orderData.partnerCompany} will be in touch within 24 hours.</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> ${orderData.orderId}</p>
            <p><strong>Service:</strong> ${orderData.productName}</p>
            <p><strong>Amount:</strong> $${orderData.totalAmount.toLocaleString()}</p>
            <p><strong>Provider:</strong> ${orderData.partnerCompany}</p>
          </div>
          
          <p>What happens next:</p>
          <ol>
            <li>${orderData.partnerContact} will contact you to discuss project details</li>
            <li>Work will begin according to the agreed timeline</li>
            <li>You'll receive regular updates on progress</li>
          </ol>
          
          <p>If you have any questions, please don't hesitate to reach out.</p>
          <p>Best regards,<br>The Partner Sales Team</p>
        </div>
      `,
    }
  }

  static generatePartnerNotificationEmail(orderData: {
    partnerEmail: string
    partnerName: string
    customerName: string
    customerEmail: string
    customerCompany?: string
    productName: string
    totalAmount: number
    partnerAmount: number
    orderId: string
  }): EmailTemplate {
    return {
      to: orderData.partnerEmail,
      subject: `New Order Received - ${orderData.productName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ea580c;">New Order Received!</h2>
          <p>Hi ${orderData.partnerName},</p>
          <p>Great news! You've received a new order for ${orderData.productName}.</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> ${orderData.orderId}</p>
            <p><strong>Customer:</strong> ${orderData.customerName}</p>
            <p><strong>Email:</strong> ${orderData.customerEmail}</p>
            ${orderData.customerCompany ? `<p><strong>Company:</strong> ${orderData.customerCompany}</p>` : ""}
            <p><strong>Service:</strong> ${orderData.productName}</p>
            <p><strong>Total Amount:</strong> $${orderData.totalAmount.toLocaleString()}</p>
            <p><strong>Your Commission:</strong> $${orderData.partnerAmount.toLocaleString()}</p>
          </div>
          
          <p><strong>Next Steps:</strong></p>
          <ol>
            <li>Contact the customer within 24 hours</li>
            <li>Discuss project requirements and timeline</li>
            <li>Begin work according to your standard process</li>
            <li>Update order status in your partner dashboard</li>
          </ol>
          
          <p>Your commission will be automatically transferred to your connected Stripe account upon project completion.</p>
          
          <p>Best regards,<br>The Partner Sales Team</p>
        </div>
      `,
    }
  }

  static generatePaymentConfirmationEmail(paymentData: {
    partnerEmail: string
    partnerName: string
    amount: number
    orderId: string
    transferId: string
  }): EmailTemplate {
    return {
      to: paymentData.partnerEmail,
      subject: `Payment Processed - $${paymentData.amount.toLocaleString()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ea580c;">Payment Processed!</h2>
          <p>Hi ${paymentData.partnerName},</p>
          <p>Your commission payment has been processed and is on its way to your bank account.</p>
          
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3>Payment Details</h3>
            <p><strong>Amount:</strong> $${paymentData.amount.toLocaleString()}</p>
            <p><strong>Order ID:</strong> ${paymentData.orderId}</p>
            <p><strong>Transfer ID:</strong> ${paymentData.transferId}</p>
            <p><strong>Expected Arrival:</strong> 2-7 business days</p>
          </div>
          
          <p>You can track all your payments and earnings in your partner dashboard.</p>
          
          <p>Best regards,<br>The Partner Sales Team</p>
        </div>
      `,
    }
  }
}
