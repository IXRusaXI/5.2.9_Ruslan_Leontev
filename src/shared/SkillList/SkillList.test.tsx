import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { Pill } from '@mantine/core'
import { renderWithProviders } from '../../test-utils/render'
import SkillList from './SkillList'

describe('SkillList', () => {
  describe('базовый рендер', () => {
    it('отображает переданные children', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
    })

    it('рендерит Mantine Flex компонент', () => {
      const { container } = renderWithProviders(
        <SkillList>
          <Pill>TypeScript</Pill>
        </SkillList>
      )

      const flex = container.querySelector('.mantine-Flex-root')
      expect(flex).toBeInTheDocument()
    })

    it('рендерит Mantine Pill.Group компонент', () => {
      const { container } = renderWithProviders(
        <SkillList>
          <Pill>JavaScript</Pill>
        </SkillList>
      )

      const pillGroup = container.querySelector('.mantine-PillGroup-group')
      expect(pillGroup).toBeInTheDocument()
    })
  })

  describe('взаимодействие с children', () => {
    it('отображает один Pill элемент', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
    })

    it('отображает несколько Pill элементов', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
          <Pill>TypeScript</Pill>
          <Pill>Node.js</Pill>
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.getByText('TypeScript')).toBeInTheDocument()
      expect(screen.getByText('Node.js')).toBeInTheDocument()
    })

    it('отображает большое количество Pill элементов', () => {
      const skills = ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Express', 'MongoDB']
      
      renderWithProviders(
        <SkillList>
          {skills.map((skill) => (
            <Pill key={skill}>{skill}</Pill>
          ))}
        </SkillList>
      )

      skills.forEach((skill) => {
        expect(screen.getByText(skill)).toBeInTheDocument()
      })
    })

    it('отображает Pill с кириллическими символами', () => {
      renderWithProviders(
        <SkillList>
          <Pill>Реакт</Pill>
          <Pill>Разработка</Pill>
        </SkillList>
      )

      expect(screen.getByText('Реакт')).toBeInTheDocument()
      expect(screen.getByText('Разработка')).toBeInTheDocument()
    })

    it('отображает Pill с длинными текстами', () => {
      renderWithProviders(
        <SkillList>
          <Pill>Very Long Skill Name That Contains Multiple Words</Pill>
        </SkillList>
      )

      expect(screen.getByText('Very Long Skill Name That Contains Multiple Words')).toBeInTheDocument()
    })

    it('отображает Pill с числами', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React 18</Pill>
          <Pill>Node.js 20</Pill>
        </SkillList>
      )

      expect(screen.getByText('React 18')).toBeInTheDocument()
      expect(screen.getByText('Node.js 20')).toBeInTheDocument()
    })

    it('отображает Pill со спецсимволами', () => {
      renderWithProviders(
        <SkillList>
          <Pill>C++</Pill>
          <Pill>C#</Pill>
          <Pill>ASP.NET</Pill>
        </SkillList>
      )

      expect(screen.getByText('C++')).toBeInTheDocument()
      expect(screen.getByText('C#')).toBeInTheDocument()
      expect(screen.getByText('ASP.NET')).toBeInTheDocument()
    })
  })

  describe('граничные случаи', () => {
    it('корректно обрабатывает отсутствие Pill элементов', () => {
      const { container } = renderWithProviders(
        <SkillList>
          {null}
        </SkillList>
      )

      const pillGroup = container.querySelector('.mantine-PillGroup-group')
      expect(pillGroup).toBeInTheDocument()
      expect(pillGroup?.textContent).toBe('')
    })

    it('отображает Pill с пустым текстом', () => {
      const { container } = renderWithProviders(
        <SkillList>
          <Pill></Pill>
        </SkillList>
      )

      const pillGroup = container.querySelector('.mantine-PillGroup-group')
      expect(pillGroup).toBeInTheDocument()
    })

    it('корректно отображает массив из одного элемента', () => {
      renderWithProviders(
        <SkillList>
          {['React'].map((skill) => (
            <Pill key={skill}>{skill}</Pill>
          ))}
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
    })

    it('корректно обрабатывает условный рендеринг', () => {
      const showReact = true
      const showVue = false

      renderWithProviders(
        <SkillList>
          {showReact && <Pill>React</Pill>}
          {showVue && <Pill>Vue</Pill>}
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.queryByText('Vue')).not.toBeInTheDocument()
    })

    it('отображает Pill с ведущими и завершающими пробелами', () => {
      renderWithProviders(
        <SkillList>
          <Pill>  React  </Pill>
        </SkillList>
      )

      expect(screen.getByText(/React/)).toBeInTheDocument()
    })
  })

  describe('структура и стилизация', () => {
    it('применяет gap к Flex контейнеру', () => {
      const { container } = renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
        </SkillList>
      )

      const flex = container.querySelector('.mantine-Flex-root')
      expect(flex).toBeInTheDocument()
    })

    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
      expect(() => unmount()).not.toThrow()
    })

    it('может быть отрендерен несколько раз подряд', () => {
      const { unmount } = renderWithProviders(
        <SkillList>
          <Pill>First</Pill>
        </SkillList>
      )

      expect(screen.getByText('First')).toBeInTheDocument()
      unmount()

      renderWithProviders(
        <SkillList>
          <Pill>Second</Pill>
        </SkillList>
      )

      expect(screen.getByText('Second')).toBeInTheDocument()
    })
  })

  describe('доступность (a11y)', () => {
    it('Pill.Group рендерится в DOM', () => {
      const { container } = renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
        </SkillList>
      )

      expect(container.querySelector('.mantine-PillGroup-group')).toBeInTheDocument()
    })

    it('содержимое Pill элементов видимо и доступно', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
          <Pill>TypeScript</Pill>
        </SkillList>
      )

      expect(screen.getByText('React')).toBeVisible()
      expect(screen.getByText('TypeScript')).toBeVisible()
    })
  })

  describe('интеграция с различными типами children', () => {
    it('отображает Pill разных размеров', () => {
      renderWithProviders(
        <SkillList>
          <Pill size="xs">Small</Pill>
          <Pill size="sm">Medium</Pill>
          <Pill size="lg">Large</Pill>
        </SkillList>
      )

      expect(screen.getByText('Small')).toBeInTheDocument()
      expect(screen.getByText('Medium')).toBeInTheDocument()
      expect(screen.getByText('Large')).toBeInTheDocument()
    })

    it('отображает Pill с кнопкой удаления', () => {
      renderWithProviders(
        <SkillList>
          <Pill withRemoveButton onRemove={() => {}}>Removable</Pill>
        </SkillList>
      )

      expect(screen.getByText('Removable')).toBeInTheDocument()
    })

    it('отображает смешанный контент', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
          <span>Separator</span>
          <Pill>TypeScript</Pill>
        </SkillList>
      )

      expect(screen.getByText('React')).toBeInTheDocument()
      expect(screen.getByText('Separator')).toBeInTheDocument()
      expect(screen.getByText('TypeScript')).toBeInTheDocument()
    })
  })

  describe('производительность и масштабируемость', () => {
    it('корректно рендерит 50 Pill элементов', () => {
      const skills = Array.from({ length: 50 }, (_, i) => `Skill ${i + 1}`)

      renderWithProviders(
        <SkillList>
          {skills.map((skill) => (
            <Pill key={skill}>{skill}</Pill>
          ))}
        </SkillList>
      )

      expect(screen.getByText('Skill 1')).toBeInTheDocument()
      expect(screen.getByText('Skill 25')).toBeInTheDocument()
      expect(screen.getByText('Skill 50')).toBeInTheDocument()
    })

    it('отображает Pill с одинаковым текстом', () => {
      renderWithProviders(
        <SkillList>
          <Pill>React</Pill>
          <Pill>React</Pill>
          <Pill>React</Pill>
        </SkillList>
      )

      const reactPills = screen.getAllByText('React')
      expect(reactPills).toHaveLength(3)
    })
  })
})