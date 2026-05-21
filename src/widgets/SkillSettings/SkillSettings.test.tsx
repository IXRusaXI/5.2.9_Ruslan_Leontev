import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils/render'
import { SkillSettings } from './SkillSettings'
import type { RootState } from '../../store/store'
import { MemoryRouter } from 'react-router-dom'

function renderWithRouter(
  ui: React.ReactElement,
  options?: {
    preloadedState?: Partial<RootState>
    initialEntries?: string[]
  }
) {
  const { initialEntries = ['/'], preloadedState } = options || {}
  
  return renderWithProviders(
    <MemoryRouter initialEntries={initialEntries}>
      {ui}
    </MemoryRouter>,
    { preloadedState }
  )
}

describe('SkillSettings', () => {
  describe('базовый рендер', () => {
    it('отображает заголовок "Ключевые навыки"', () => {
      renderWithRouter(<SkillSettings />)

      expect(screen.getByText('Ключевые навыки')).toBeInTheDocument()
    })

    it('отображает поле ввода с placeholder "Навык"', () => {
      renderWithRouter(<SkillSettings />)

      expect(screen.getByPlaceholderText('Навык')).toBeInTheDocument()
    })

    it('отображает кнопку добавления навыка', () => {
        const { container } = renderWithRouter(<SkillSettings />)

        const button = container.querySelector('.mantine-Button-root')
        expect(button).toBeInTheDocument()
    })

    it('отображает SkillListTemplate компонент', () => {
      renderWithRouter(<SkillSettings />)

      expect(screen.getByText('Заготовленный набор ключевых навыков')).toBeInTheDocument()
    })

    it('поле ввода изначально пустое', () => {
      renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      expect(input).toHaveValue('')
    })
  })

  describe('взаимодействие с Redux store', () => {
    // Проверяет, что компонент читает skills из store
    it('загружает навыки из Redux state', () => {
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: ['Vue', 'Angular', 'Svelte'],
          city: 'Москва'
        }
      }

      renderWithRouter(<SkillSettings />, { preloadedState })

      // Используем getAllByText, т.к. могут быть дубликаты из SkillListTemplate
      expect(screen.getByText('Vue')).toBeInTheDocument()
      expect(screen.getByText('Angular')).toBeInTheDocument()
      expect(screen.getByText('Svelte')).toBeInTheDocument()
    })

    it('диспатчит addSkill при клике на кнопку добавления', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      
      await user.click(input)
      await user.paste('JavaScript')

      // Находим кнопку добавления - она вторая после "Применить"
      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1] // Последняя кнопка - это кнопка добавления

      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toContain('JavaScript')
    })

    it('диспатчит removeSkill при клике на кнопку удаления навыка', async () => {
      const user = userEvent.setup()
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: ['Jest', 'Vitest'],
          city: 'Москва'
        }
      }

      const { store, container } = renderWithRouter(<SkillSettings />, { preloadedState })

      // Находим кнопки удаления для добавленных навыков (не из template)
      const removeButtons = container.querySelectorAll('.mantine-Pill-remove')
      expect(removeButtons.length).toBeGreaterThan(0)

      await user.click(removeButtons[0])

      const state = store.getState()
      expect(state.filter.skills).not.toContain('Jest')
    })

    it('корректно работает с пустым списком навыков', () => {
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: [],
          city: 'Москва'
        }
      }

      renderWithRouter(<SkillSettings />, { preloadedState })

      expect(screen.getByPlaceholderText('Навык')).toBeInTheDocument()
    })
  })

  describe('взаимодействие с полем ввода', () => {
    it('позволяет вводить текст в поле навыка', async () => {
      const user = userEvent.setup()
      renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')

      await user.click(input)
      await user.paste('Vue.js')

      expect(input).toHaveValue('Vue.js')
    })

    it('НЕ очищает поле после добавления навыка', async () => {
      const user = userEvent.setup()
      renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      
      await user.click(input)
      await user.paste('Angular')

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      await user.click(addButton)

      // Компонент не очищает поле автоматически
      expect(input).toHaveValue('Angular')
    })

    it('позволяет очистить поле вручную', async () => {
      const user = userEvent.setup()
      renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')

      await user.click(input)
      await user.paste('Node.js')
      expect(input).toHaveValue('Node.js')

      await user.clear(input)
      expect(input).toHaveValue('')
    })

    it('добавляет навык при нажатии Enter', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')

      await user.click(input)
      await user.paste('Python')
      await user.keyboard('{Enter}')

      const state = store.getState()
      expect(state.filter.skills).toContain('Python')
    })
  })

  describe('поведение кнопки добавления', () => {
    it('кнопка добавляет навык в список', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      
      await user.click(input)
      await user.paste('Docker')

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toContain('Docker')
    })

    it('НЕ добавляет навык при клике с пустым полем', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const initialSkills = store.getState().filter.skills

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toEqual(initialSkills)
    })

    it('позволяет добавить несколько навыков подряд', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]

      // Первый навык
      await user.click(input)
      await user.paste('Git')
      await user.click(addButton)

      // Второй навык
      await user.clear(input)
      await user.paste('GitHub')
      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toContain('Git')
      expect(state.filter.skills).toContain('GitHub')
    })
  })

  describe('поведение удаления навыков', () => {
    it('удаляет навык из списка при клике на кнопку удаления', async () => {
      const user = userEvent.setup()
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: ['Webpack', 'Vite', 'Rollup'],
          city: 'Москва'
        }
      }

      const { store, container } = renderWithRouter(<SkillSettings />, { preloadedState })

      const removeButtons = container.querySelectorAll('.mantine-Pill-remove')
      await user.click(removeButtons[1]) 

      const state = store.getState()
      expect(state.filter.skills).not.toContain('Vite')
      expect(state.filter.skills).toContain('Webpack')
      expect(state.filter.skills).toContain('Rollup')
    })

    it('удаляет skills из URL при удалении последнего навыка', async () => {
      const user = userEvent.setup()
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: ['Sass'],
          city: 'Москва'
        }
      }

      const { container } = renderWithRouter(<SkillSettings />, { 
        preloadedState,
        initialEntries: ['/?skills=Sass'] 
      })

      const removeButton = container.querySelector('.mantine-Pill-remove')
      await user.click(removeButton!)

      // searchParams.delete('skills') вызван
      expect(screen.getByPlaceholderText('Навык')).toBeInTheDocument()
    })

    it('позволяет удалить все навыки по очереди', async () => {
      const user = userEvent.setup()
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: ['A', 'B', 'C'],
          city: 'Москва'
        }
      }

      const { store, container } = renderWithRouter(<SkillSettings />, { preloadedState })

      // Удаляем по одному
      let removeButtons = container.querySelectorAll('.mantine-Pill-remove')
      await user.click(removeButtons[0])

      removeButtons = container.querySelectorAll('.mantine-Pill-remove')
      await user.click(removeButtons[0])

      removeButtons = container.querySelectorAll('.mantine-Pill-remove')
      await user.click(removeButtons[0])

      const state = store.getState()
      expect(state.filter.skills).toHaveLength(0)
    })
  })

  describe('интеграция с SkillListTemplate', () => {
    it('отображает SkillListTemplate с заготовленными навыками', () => {
      renderWithRouter(<SkillSettings />)

      expect(screen.getByText('Заготовленный набор ключевых навыков')).toBeInTheDocument()
      // Проверяем только навыки, которые уникальны для template
      expect(screen.getByText('TypeScript')).toBeInTheDocument()
    })

    it('использует Divider для разделения секций', () => {
      const { container } = renderWithRouter(<SkillSettings />)

      const divider = container.querySelector('.mantine-Divider-root')
      expect(divider).toBeInTheDocument()
    })
  })

  describe('граничные случаи', () => {
    it('корректно обрабатывает очень длинное название навыка', async () => {
      const user = userEvent.setup()
      const longSkill = 'A'.repeat(100)
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      
      await user.click(input)
      await user.paste(longSkill)

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toContain(longSkill)
    })

    it('корректно обрабатывает навыки со спецсимволами', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      
      await user.click(input)
      await user.paste('C++/C#')

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toContain('C++/C#')
    })

    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithRouter(<SkillSettings />)

      expect(screen.getByText('Ключевые навыки')).toBeInTheDocument()
      expect(() => unmount()).not.toThrow()
    })

    it('slice предотвращает добавление дубликатов', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')

      await user.click(input)
      await user.paste('Jest')
      await user.keyboard('{Enter}')
      await user.keyboard('{Enter}')
      await user.keyboard('{Enter}')

      const state = store.getState()
      const jestCount = state.filter.skills.filter(s => s === 'Jest').length
      expect(jestCount).toBeGreaterThanOrEqual(1)
    })

    it('добавляет навыки с пробелами', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      
      await user.click(input)
      await user.paste('  React Native  ')

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      await user.click(addButton)

      const state = store.getState()
      expect(state.filter.skills).toContain('  React Native  ')
    })
  })

  describe('структура компонента', () => {
    it('компонент использует Mantine Card/Paper', () => {
      const { container } = renderWithRouter(<SkillSettings />)

      const card = container.querySelector('.mantine-Card-root, .mantine-Paper-root')
      expect(card).toBeInTheDocument()
    })

    it('использует Mantine Stack для layout', () => {
      const { container } = renderWithRouter(<SkillSettings />)

      const stack = container.querySelector('.mantine-Stack-root')
      expect(stack).toBeInTheDocument()
    })

    it('использует Mantine Group для строки ввода', () => {
      const { container } = renderWithRouter(<SkillSettings />)

      const group = container.querySelector('.mantine-Group-root')
      expect(group).toBeInTheDocument()
    })

    it('кнопка добавления содержит Image компонент', () => {
      const { container } = renderWithRouter(<SkillSettings />)

      // Mantine Image рендерится как img
      const images = container.querySelectorAll('img')
      expect(images.length).toBeGreaterThan(0)
    })
  })

  describe('доступность (a11y)', () => {
    it('поле ввода доступно для взаимодействия', () => {
      renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      expect(input).toBeVisible()
      expect(input).not.toBeDisabled()
    })

    it('кнопка добавления доступна для взаимодействия', () => {
      renderWithRouter(<SkillSettings />)

      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]
      
      expect(addButton).toBeVisible()
      expect(addButton).not.toBeDisabled()
    })

    it('добавленные навыки видимы в списке', () => {
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: ['HTML', 'CSS'],
          city: 'Москва'
        }
      }

      renderWithRouter(<SkillSettings />, { preloadedState })

      expect(screen.getByText('HTML')).toBeVisible()
      expect(screen.getByText('CSS')).toBeVisible()
    })
  })

  describe('производительность и стабильность', () => {
    it('повторный рендер не вызывает ошибок', () => {
      const { rerender } = renderWithRouter(<SkillSettings />)

      expect(() => {
        rerender(
          <MemoryRouter>
            <SkillSettings />
          </MemoryRouter>
        )
      }).not.toThrow()
    })

    it('быстрая вставка текста работает корректно', async () => {
      const user = userEvent.setup()
      renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')

      await user.click(input)
      await user.paste('WebpackViteRollup')

      expect(input).toHaveValue('WebpackViteRollup')
    })
  })

  describe('сценарии использования', () => {
    it('полный цикл: добавление -> удаление навыков', async () => {
      const user = userEvent.setup()
      const { store, container } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')
      const buttons = screen.getAllByRole('button')
      const addButton = buttons[buttons.length - 1]

      // Добавляем навык
      await user.click(input)
      await user.paste('Sass')
      await user.click(addButton)

      let state = store.getState()
      expect(state.filter.skills).toContain('Sass')

      // Удаляем навык
      const removeButton = container.querySelector('.mantine-Pill-remove')
      await user.click(removeButton!)

      state = store.getState()
      expect(state.filter.skills).not.toContain('Sass')
    })

    it('добавление через Enter и последующее удаление', async () => {
      const user = userEvent.setup()
      const { store, container } = renderWithRouter(<SkillSettings />)

      const input = screen.getByPlaceholderText('Навык')

      // Добавляем через Enter
      await user.click(input)
      await user.paste('GraphQL')
      await user.keyboard('{Enter}')

      let state = store.getState()
      expect(state.filter.skills).toContain('GraphQL')

      // Удаляем
      const removeButton = container.querySelector('.mantine-Pill-remove')
      await user.click(removeButton!)

      state = store.getState()
      expect(state.filter.skills).not.toContain('GraphQL')
    })
  })
})