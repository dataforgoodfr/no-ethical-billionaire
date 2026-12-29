// birthDate: "YYYY-MM-DD". Split instead of new Date(birthDate), which parses as UTC midnight and can shift the day.
export function getAge(birthDate: string, today = new Date()): number {
  const [year, month, day] = birthDate.split('-').map(Number)
  const age = today.getFullYear() - year
  const currentMonth = today.getMonth() + 1
  const hadBirthdayThisYear =
    currentMonth > month || (currentMonth === month && today.getDate() >= day)
  return hadBirthdayThisYear ? age : age - 1
}
