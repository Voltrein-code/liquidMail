import nodemailer from 'nodemailer'
import type { ComposeInput } from '../../shared/types/mail'
import { accountRepository } from '../db/repositories/accountRepository'
import { readCredential } from '../security/credentials'

export const smtpClient = {
  async send(input: ComposeInput): Promise<void> {
    const account = (await accountRepository.all()).find((item) => item.id === input.accountId)
    if (!account) throw new Error('Account not found')
    const password = await readCredential(account.id)
    if (!password || account.smtpHost.includes('example.com')) return

    const transport = nodemailer.createTransport({
      host: account.smtpHost,
      port: account.smtpPort,
      secure: account.secure,
      auth: { user: account.email, pass: password }
    })

    await transport.sendMail({
      from: `${account.displayName} <${account.email}>`,
      to: input.to,
      subject: input.subject,
      text: input.body,
      html: `<p>${input.body.replace(/\n/g, '<br />')}</p>`
    })
  }
}
