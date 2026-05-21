import { describe, it, expect, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils/render'
import SearchInput from './SearchInput'

describe('SearchInput', () => {
  describe('базовый рендер', () => {
    it('отображает инпут с placeholder', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      expect(input).toBeInTheDocument()
    })

    it('отображает переданное значение в инпуте', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="Frontend Developer" onChange={mockOnChange} />)

      const input = screen.getByDisplayValue('Frontend Developer')
      expect(input).toBeInTheDocument()
    })

    it('отображает иконку поиска', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const searchIcon = screen.getByAltText('search')
      expect(searchIcon).toBeInTheDocument()
      expect(searchIcon).toHaveAttribute('src')
    })

    it('инпут доступен и не disabled', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      expect(input).toBeEnabled()
    })
  })

  describe('взаимодействие с пропом value', () => {
    it('отображает пустое значение', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании') as HTMLInputElement
      expect(input.value).toBe('')
    })

    it('отображает непустое значение', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="React Developer" onChange={mockOnChange} />)

      const input = screen.getByDisplayValue('React Developer') as HTMLInputElement
      expect(input.value).toBe('React Developer')
    })

    it('отображает значение с пробелами', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="  Senior Frontend  " onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании') as HTMLInputElement
      expect(input.value).toBe('  Senior Frontend  ')
    })

    it('отображает длинное значение', () => {
      const mockOnChange = vi.fn()
      const longValue = 'Senior Frontend Developer with React and TypeScript experience'
      renderWithProviders(<SearchInput value={longValue} onChange={mockOnChange} />)

      const input = screen.getByDisplayValue(longValue) as HTMLInputElement
      expect(input.value).toBe(longValue)
    })
  })

  describe('взаимодействие с коллбеком onChange', () => {
    it('вызывает onChange при вводе текста', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      await user.type(input, 'F')

      expect(mockOnChange).toHaveBeenCalled()
    })

    it('вызывает onChange с корректным event объектом', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      await user.type(input, 'T')

      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          target: expect.objectContaining({
            value: expect.any(String),
          }),
        })
      )
    })

    it('вызывает onChange для каждого введённого символа', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      await user.type(input, 'abc')

      expect(mockOnChange).toHaveBeenCalledTimes(3)
    })

    it('вызывает onChange при удалении символов', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="Test" onChange={mockOnChange} />)

      const input = screen.getByDisplayValue('Test')
      await user.clear(input)

      expect(mockOnChange).toHaveBeenCalled()
    })

    it('вызывает onChange при вставке текста', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      await user.click(input)
      await user.paste('Pasted text')

      expect(mockOnChange).toHaveBeenCalled()
    })
  })

  describe('пользовательские действия', () => {
    it('позволяет пользователю вводить текст', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      await user.type(input, 'Developer')

      expect(mockOnChange).toHaveBeenCalled()
    })

    it('позволяет очистить инпут', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="Some text" onChange={mockOnChange} />)

      const input = screen.getByDisplayValue('Some text')
      await user.clear(input)

      expect(mockOnChange).toHaveBeenCalled()
    })

    it('позволяет выделить и заменить текст', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="Old text" onChange={mockOnChange} />)

      const input = screen.getByDisplayValue('Old text')
      await user.clear(input)
      await user.type(input, 'New text')

      expect(mockOnChange).toHaveBeenCalled()
    })

    it('получает фокус при клике', async () => {
      const user = userEvent.setup()
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      await user.click(input)

      expect(input).toHaveFocus()
    })
  })

  describe('иконка поиска', () => {
    it('иконка поиска имеет alt текст "search"', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const searchIcon = screen.getByAltText('search')
      expect(searchIcon).toHaveAccessibleName('search')
    })

    it('иконка поиска имеет размеры 20x20', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const searchIcon = screen.getByAltText('search')
      expect(searchIcon).toHaveAttribute('height', '20')
      expect(searchIcon).toHaveAttribute('width', '20')
    })

    it('иконка поиска является img элементом', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const searchIcon = screen.getByAltText('search')
      expect(searchIcon.tagName).toBe('IMG')
    })
  })

  describe('стилизация', () => {
    it('применяет класс search-input', () => {
      const mockOnChange = vi.fn()
      const { container } = renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const inputWrapper = container.querySelector('.search-input')
      expect(inputWrapper).toBeInTheDocument()
    })

    it('рендерит Mantine Input компонент', () => {
      const mockOnChange = vi.fn()
      const { container } = renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const mantineInput = container.querySelector('.mantine-Input-wrapper')
      expect(mantineInput).toBeInTheDocument()
    })
  })

  describe('граничные случаи', () => {
    it('корректно обрабатывает пустую строку как value', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании') as HTMLInputElement
      expect(input.value).toBe('')
    })

    it('корректно отображает спецсимволы в value', () => {
      const mockOnChange = vi.fn()
      const specialChars = '!@#$%^&*()'
      renderWithProviders(<SearchInput value={specialChars} onChange={mockOnChange} />)

      const input = screen.getByDisplayValue(specialChars) as HTMLInputElement
      expect(input.value).toBe(specialChars)
    })

    it('корректно отображает числа в value', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="12345" onChange={mockOnChange} />)

      const input = screen.getByDisplayValue('12345') as HTMLInputElement
      expect(input.value).toBe('12345')
    })

    it('корректно отображает Unicode символы', () => {
      const mockOnChange = vi.fn()
      const unicodeText = 'Разработчик 👨‍💻'
      renderWithProviders(<SearchInput value={unicodeText} onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании') as HTMLInputElement
      expect(input.value).toBe(unicodeText)
    })
  })

  describe('доступность (a11y)', () => {
    it('инпут доступен через placeholder текст', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      expect(screen.getByPlaceholderText('Должность или название компании')).toBeInTheDocument()
    })

    it('иконка поиска имеет alt текст для скринридеров', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const searchIcon = screen.getByAltText('search')
      expect(searchIcon).toBeVisible()
    })

    it('рендерит input элемент', () => {
      const mockOnChange = vi.fn()
      renderWithProviders(<SearchInput value="" onChange={mockOnChange} />)

      const input = screen.getByPlaceholderText('Должность или название компании')
      expect(input.tagName).toBe('INPUT')
    })
  })
})