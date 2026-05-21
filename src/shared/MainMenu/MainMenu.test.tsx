// src/widgets/MainMenu/MainMenu.test.tsx
import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test-utils/render'
import MainMenu from './MainMenu'

describe('MainMenu', () => {
  describe('базовый рендер', () => {
    // Проверяет, что отображается текст "Вакансии FE"
    it('отображает текст "Вакансии FE"', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
    })

    // Проверяет, что отображается текст "Обо мне"
    it('отображает текст "Обо мне"', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Обо мне')).toBeInTheDocument()
    })

    // Проверяет, что оба пункта меню присутствуют одновременно
    it('отображает оба пункта меню', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
      expect(screen.getByText('Обо мне')).toBeInTheDocument()
    })
  })

  describe('иконки и изображения', () => {
    // Проверяет, что присутствуют обе иконки (blueDot и aboutMe)
    it('отображает две иконки', () => {
      renderWithProviders(<MainMenu />)

      const images = screen.getAllByRole('img')
      expect(images).toHaveLength(2)
    })

    // Проверяет, что все иконки имеют атрибут src
    it('все иконки имеют корректный src атрибут', () => {
      renderWithProviders(<MainMenu />)

      const images = screen.getAllByRole('img')
      images.forEach(img => {
        expect(img).toHaveAttribute('src')
      })
    })
  })

  describe('структура и layout', () => {
    // Проверяет, что компонент содержит Group-контейнеры
    it('рендерит Group-контейнеры с Mantine классами', () => {
      const { container } = renderWithProviders(<MainMenu />)

      const groups = container.querySelectorAll('.mantine-Group-root')
      expect(groups.length).toBeGreaterThan(0)
    })

    // Проверяет, что Text компоненты присутствуют
    it('рендерит Text компоненты Mantine', () => {
      const { container } = renderWithProviders(<MainMenu />)

      const textElements = container.querySelectorAll('.mantine-Text-root')
      expect(textElements.length).toBe(2)
    })
  })

  describe('текстовый контент', () => {
    it('текст "Вакансии FE" имеет корректное содержимое', () => {
      renderWithProviders(<MainMenu />)

      const vacanciesText = screen.getByText('Вакансии FE')
      expect(vacanciesText).toHaveTextContent('Вакансии FE')
    })

    it('текст "Обо мне" имеет корректное содержимое', () => {
      renderWithProviders(<MainMenu />)

      const aboutMeText = screen.getByText('Обо мне')
      expect(aboutMeText).toHaveTextContent('Обо мне')
    })

    it('тексты не содержат лишних пробелов или символов', () => {
      renderWithProviders(<MainMenu />)

      const vacanciesText = screen.getByText('Вакансии FE')
      const aboutMeText = screen.getByText('Обо мне')
      
      expect(vacanciesText.textContent).toBe('Вакансии FE')
      expect(aboutMeText.textContent).toBe('Обо мне')
    })
  })

  describe('доступность (a11y)', () => {
    it('иконки доступны через role="img"', () => {
      renderWithProviders(<MainMenu />)

      const images = screen.getAllByRole('img')
      expect(images).toHaveLength(2)
      images.forEach(img => {
        expect(img).toBeInTheDocument()
      })
    })

    it('текстовые элементы видимы и доступны', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Вакансии FE')).toBeVisible()
      expect(screen.getByText('Обо мне')).toBeVisible()
    })
  })

  describe('граничные случаи', () => {
    it('рендерится корректно без передачи пропов', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
      expect(screen.getByText('Обо мне')).toBeInTheDocument()
    })

    it('может быть отрендерен несколько раз подряд', () => {
      const { unmount } = renderWithProviders(<MainMenu />)
      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
      
      unmount()
      
      renderWithProviders(<MainMenu />)
      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
    })

    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithProviders(<MainMenu />)
      
      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
      
      expect(() => unmount()).not.toThrow()
    })
  })

  describe('состав пунктов меню', () => {
    it('пункты меню расположены в правильном порядке', () => {
      renderWithProviders(<MainMenu />)

      const textElements = screen.getAllByText(/Вакансии FE|Обо мне/)
      expect(textElements[0]).toHaveTextContent('Вакансии FE')
      expect(textElements[1]).toHaveTextContent('Обо мне')
    })

    it('пункт "Вакансии FE" содержит текст', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Вакансии FE')).toBeInTheDocument()
    })

    it('пункт "Обо мне" содержит текст', () => {
      renderWithProviders(<MainMenu />)

      expect(screen.getByText('Обо мне')).toBeInTheDocument()
    })

    it('оба пункта меню содержат иконки', () => {
      renderWithProviders(<MainMenu />)

      const images = screen.getAllByRole('img')
      expect(images).toHaveLength(2)
    })
  })
})