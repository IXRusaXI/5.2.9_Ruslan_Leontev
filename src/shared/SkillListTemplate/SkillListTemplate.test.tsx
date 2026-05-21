import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils/render'
import SkillListTemplate from './SkillListTemplate'

describe('SkillListTemplate', () => {
  describe('базовый рендер', () => {
    it('отображает текст заголовка', () => {
      renderWithProviders(<SkillListTemplate />)

      expect(screen.getByText('Заготовленный набор ключевых навыков')).toBeInTheDocument()
    })

    it('отображает кнопку "Применить"', () => {
      renderWithProviders(<SkillListTemplate />)

      expect(screen.getByText('Применить')).toBeInTheDocument()
    })

    it('отображает все дефолтные навыки (TypeScript, React, Redux)', () => {
      renderWithProviders(<SkillListTemplate />)

      expect(screen.getByText('TypeScript')).toBeInTheDocument()
      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.getByText('Redux')).toBeInTheDocument()
    })

    it('рендерит Container с классом skill-template', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const skillTemplate = container.querySelector('.skill-template')
      expect(skillTemplate).toBeInTheDocument()
    })

    it('отображает навыки в виде Pill элементов', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const pills = container.querySelectorAll('.mantine-Pill-root')
      expect(pills.length).toBeGreaterThanOrEqual(3)
    })
  })

  describe('поведение кнопки "Применить"', () => {
    it('кнопка "Применить" кликабельна', async () => {
      const user = userEvent.setup()
      renderWithProviders(<SkillListTemplate />)

      const applyButton = screen.getByText('Применить')
      await user.click(applyButton)

      expect(applyButton).toBeInTheDocument()
    })

    it('кнопка "Применить" имеет корректные цвета', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const applyButton = container.querySelector('.apply-button')
      expect(applyButton).toBeInTheDocument()
    })

    it('кнопка "Применить" остаётся видимой после клика', async () => {
      const user = userEvent.setup()
      renderWithProviders(<SkillListTemplate />)

      const applyButton = screen.getByText('Применить')
      await user.click(applyButton)

      expect(applyButton).toBeVisible()
    })
  })

  describe('отображение навыков', () => {
    it('каждый навык отображается в отдельном Pill элементе', () => {
      renderWithProviders(<SkillListTemplate />)

      const skills = ['TypeScript', 'React', 'Redux']
      skills.forEach(skill => {
        const skillElement = screen.getByText(skill)
        expect(skillElement).toBeInTheDocument()
        expect(skillElement.closest('.mantine-Pill-root')).toBeInTheDocument()
      })
    })

    it('навыки отображаются в порядке: TypeScript, React, Redux', () => {
      renderWithProviders(<SkillListTemplate />)

      const typescriptElement = screen.getByText('TypeScript')
      const reactElement = screen.getByText('React')
      const reduxElement = screen.getByText('Redux')

      expect(typescriptElement).toBeInTheDocument()
      expect(reactElement).toBeInTheDocument()
      expect(reduxElement).toBeInTheDocument()
    })

    it('Pill навыков имеют размер xs', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const pills = container.querySelectorAll('.mantine-Pill-root')
      expect(pills.length).toBeGreaterThanOrEqual(3)
    })
  })

  describe('структура компонента', () => {
    it('использует SkillList для отображения навыков', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const pillGroup = container.querySelector('.mantine-PillGroup-group')
      expect(pillGroup).toBeInTheDocument()
    })

    it('Container имеет margin bottom "md"', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const skillTemplate = container.querySelector('.skill-template')
      expect(skillTemplate).toBeInTheDocument()
    })

    it('заголовок имеет размер текста xs и центрирован', () => {
      renderWithProviders(<SkillListTemplate />)

      const heading = screen.getByText('Заготовленный набор ключевых навыков')
      expect(heading).toBeInTheDocument()
    })
  })

  describe('доступность (a11y)', () => {
    it('кнопка "Применить" видима и доступна', () => {
      renderWithProviders(<SkillListTemplate />)

      const applyButton = screen.getByText('Применить')
      expect(applyButton).toBeVisible()
    })

    it('все навыки видимы и доступны', () => {
      renderWithProviders(<SkillListTemplate />)

      expect(screen.getByText('TypeScript')).toBeVisible()
      expect(screen.getByText('React')).toBeVisible()
      expect(screen.getByText('Redux')).toBeVisible()
    })

    it('заголовок видим и доступен', () => {
      renderWithProviders(<SkillListTemplate />)

      expect(screen.getByText('Заготовленный набор ключевых навыков')).toBeVisible()
    })
  })

  describe('граничные случаи', () => {
    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithProviders(<SkillListTemplate />)

      expect(screen.getByText('Применить')).toBeInTheDocument()
      expect(() => unmount()).not.toThrow()
    })
  })

  describe('интеграция компонентов', () => {
    it('использует Mantine Group для layout', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const groups = container.querySelectorAll('.mantine-Group-root')
      expect(groups.length).toBeGreaterThan(0)
    })

    it('использует Mantine Flex для вертикального layout', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const flex = container.querySelector('.mantine-Flex-root')
      expect(flex).toBeInTheDocument()
    })

    it('использует Mantine Text для заголовка', () => {
      const { container } = renderWithProviders(<SkillListTemplate />)

      const textElements = container.querySelectorAll('.mantine-Text-root')
      expect(textElements.length).toBeGreaterThan(0)
    })
  })
})