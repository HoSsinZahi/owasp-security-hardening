const { validateEmail, validatePassword, validateInput } = require('../src/validation');

describe('validation', () => {
  test('accepts safe input', () => {
    expect(validateEmail('safe@example.com')).toBe('safe@example.com');
    expect(validatePassword('Str0ng!Password123')).toBe('Str0ng!Password123');
    expect(validateInput('Hello world', { fieldName: 'Comment', maxLength: 100 })).toBe(
      'Hello world'
    );
  });

  test('rejects unsafe input', () => {
    expect(() =>
      validateInput("<script>alert('x')</script>", { fieldName: 'Comment', maxLength: 100 })
    ).toThrow('contains disallowed script content');
    expect(() =>
      validateInput("1' OR 1=1 --", { fieldName: 'Comment', maxLength: 100 })
    ).toThrow('contains disallowed SQL-like content');
    expect(() => validateEmail('')).toThrow('cannot be empty');
  });
});
