export default function formatCardNumber(cardNumber) {
  const grouped = cardNumber.replace(/(.{4})(?=.)/g, `$1`)
  const persian = grouped.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])

  return persian
}
