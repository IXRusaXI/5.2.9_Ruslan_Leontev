import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test-utils/render'
import Logo from './Logo'

describe('Logo', () => {
  describe('базовый рендер', () => {
    it('отображает кнопку с текстом "hh"', () => {
      renderWithProviders(<Logo />)

      const hhButton = screen.getByRole('button', { name: 'hh' })
      expect(hhButton).toBeInTheDocument()
    })

    it('отображает текст ".FrontEnd"', () => {
      renderWithProviders(<Logo />)

      expect(screen.getByText('.FrontEnd')).toBeInTheDocument()
    })

    it('отображает кнопку "hh" и текст ".FrontEnd" вместе', () => {
      renderWithProviders(<Logo />)

      expect(screen.getByRole('button', { name: 'hh' })).toBeInTheDocument()
      expect(screen.getByText('.FrontEnd')).toBeInTheDocument()
    })
  })

  describe('поведение кнопки', () => {
    it('кнопка "hh" доступна и не disabled', () => {
      renderWithProviders(<Logo />)

      const hhButton = screen.getByRole('button', { name: 'hh' })
      expect(hhButton).toBeEnabled()
    })

    it('кнопка "hh" имеет корректный тип элемента', () => {
      renderWithProviders(<Logo />)

      const hhButton = screen.getByRole('button', { name: 'hh' })
      expect(hhButton.tagName).toBe('BUTTON')
    })
  })

  describe('текстовый контент', () => {
    it('текст ".FrontEnd" имеет корректное содержимое', () => {
      renderWithProviders(<Logo />)

      const frontendText = screen.getByText('.FrontEnd')
      expect(frontendText).toHaveTextContent('.FrontEnd')
    })

    it('текст ".FrontEnd" не содержит лишних пробелов или символов', () => {
      renderWithProviders(<Logo />)

      const frontendText = screen.getByText('.FrontEnd')
      expect(frontendText.textContent).toBe('.FrontEnd')
    })
  })

  describe('структура компонента', () => {
    it('рендерит Flex-контейнеры с Mantine классами', () => {
      const { container } = renderWithProviders(<Logo />)

      const flexElements = container.querySelectorAll('.mantine-Flex-root')
      expect(flexElements.length).toBeGreaterThan(0)
    })

    it('рендерит Text компонент Mantine', () => {
      const { container } = renderWithProviders(<Logo />)

      const textElement = container.querySelector('.mantine-Text-root')
      expect(textElement).toBeInTheDocument()
    })

    it('рендерит Button компонент Mantine', () => {
      const { container } = renderWithProviders(<Logo />)

      const buttonElement = container.querySelector('.mantine-Button-root')
      expect(buttonElement).toBeInTheDocument()
    })
  })

  describe('доступность (a11y)', () => {
    it('кнопка "hh" доступна через role="button"', () => {
      renderWithProviders(<Logo />)

      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('кнопка "hh" имеет доступное имя', () => {
      renderWithProviders(<Logo />)

      const hhButton = screen.getByRole('button', { name: 'hh' })
      expect(hhButton).toHaveAccessibleName('hh')
    })

    it('текст ".FrontEnd" доступен для скринридеров', () => {
      renderWithProviders(<Logo />)

      const frontendText = screen.getByText('.FrontEnd')
      expect(frontendText).toBeVisible()
    })
  })

  describe('граничные случаи', () => {
    it('рендерится корректно без передачи пропов', () => {
      renderWithProviders(<Logo />)

      expect(screen.getByRole('button', { name: 'hh' })).toBeInTheDocument()
      expect(screen.getByText('.FrontEnd')).toBeInTheDocument()
    })

    it('может быть отрендерен несколько раз подряд', () => {
      const { unmount } = renderWithProviders(<Logo />)
      expect(screen.getByText('.FrontEnd')).toBeInTheDocument()
      
      unmount()
      
      renderWithProviders(<Logo />)
      expect(screen.getByText('.FrontEnd')).toBeInTheDocument()
    })

    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithProviders(<Logo />)
      
      expect(screen.getByRole('button', { name: 'hh' })).toBeInTheDocument()
      
      expect(() => unmount()).not.toThrow()
    })
  })
})