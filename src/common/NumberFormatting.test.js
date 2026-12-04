import { formNum } from './NumberFormatting'

test('formats numbers for display', () => {
    expect(formNum(0)).toBe(0)
    expect(formNum(42)).toBe(42)
    expect(formNum(3.14159)).toBe('3.142')
    expect(formNum(123456)).toBe('1.235e+5')
    expect(formNum(0.001234)).toBe('1.234e-3')
    expect(formNum('n/a')).toBe('n/a')
})
