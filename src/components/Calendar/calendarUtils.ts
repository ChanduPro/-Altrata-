export function getMonthMatrix(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const matrix: (number | null)[] = [];

  // leading empty cells
  for (let i = 0; i < firstDay; i++) matrix.push(null);

  // days
  for (let day = 1; day <= daysInMonth; day++) matrix.push(day);

  return matrix;
}

export function getMonthName(month: number): string {
  return [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ][month];
 
}