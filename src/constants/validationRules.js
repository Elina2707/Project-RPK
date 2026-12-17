export const VALIDATION_RULES = {
  year: { min: 1950, max: new Date().getFullYear() },
  subjects: ['Информатика', 'Физика', 'Математика', 'Химия', 'История'],
  types: ['Учебник', 'Методичка', 'Презентация', 'Лабораторная'],
  title: { min: 3, max: 120 },
  author: { min: 3, max: 80 },
  authorPattern: /^[А-ЯЁ][а-яё]+(\s+[А-ЯЁ]\.?\s*[А-ЯЁ]?\.?|\s+[А-ЯЁ][а-яё]+\s+[А-ЯЁ][а-яё]+)$/,
}
