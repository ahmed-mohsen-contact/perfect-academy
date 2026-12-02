import site from '../config/site'

/**
 * يبني رابط واتساب مع رسالة جاهزة ومُرمّزة.
 * الصيغة: https://wa.me/<number>?text=<encoded message>
 */
export function buildWhatsAppUrl(message = site.whatsapp.defaultMessage) {
  const number = String(site.whatsapp.number).replace(/[\s+()-]/g, '')
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${text}`
}

export function stageMessage(stage) {
  return `السلام عليكم، أرغب بالاستفسار عن المتابعة والتأسيس لمرحلة (${stage}) في أكاديمية بيرفكت.`
}

export function serviceMessage(service) {
  return `السلام عليكم، أرغب بالاستفسار عن خدمة (${service}) في أكاديمية بيرفكت.`
}

export function supportMessage(program) {
  return `السلام عليكم، أرغب بالاستفسار عن برنامج (${program}) في أكاديمية بيرفكت.`
}
