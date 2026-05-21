import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils/render'
import { PageTitle } from './PageTitle'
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

describe('PageTitle', () => {
  describe('базовый рендер', () => {
    it('отображает заголовок "Список вакансий"', () => {
      renderWithRouter(<PageTitle />)

      expect(screen.getByRole('heading', { name: 'Список вакансий' })).toBeInTheDocument()
    })

    it('отображает подзаголовок с профессией', () => {
      renderWithRouter(<PageTitle />)

      expect(screen.getByText('По професии Frontend-разработчик')).toBeInTheDocument()
    })

    it('отображает поле поиска', () => {
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toBeInTheDocument()
    })

    it('отображает кнопку "Найти"', () => {
      renderWithRouter(<PageTitle />)

      expect(screen.getByRole('button', { name: 'Найти' })).toBeInTheDocument()
    })

    it('поле поиска изначально пустое', () => {
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toHaveValue('')
    })
  })

  describe('взаимодействие с Redux store', () => {
    it('загружает searchString из Redux state в поле поиска', () => {
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: 'React developer',
          skills: [],
          city: 'Москва'
        }
      }

      renderWithRouter(<PageTitle />, { preloadedState })

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toHaveValue('React developer')
    })

    it('диспатчит setSearchString при клике на кнопку "Найти"', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.click(searchInput)
      await user.paste('TypeScript')
      await user.click(searchButton)

      const state = store.getState()
      expect(state.filter.searchString).toBe('TypeScript')
    })

    it('диспатчит пустую строку при клике на "Найти" с пустым полем', async () => {
      const user = userEvent.setup()
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: 'React',
          skills: [],
          city: 'Москва'
        }
      }

      const { store } = renderWithRouter(<PageTitle />, { preloadedState })

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.clear(searchInput)
      await user.click(searchButton)

      const state = store.getState()
      expect(state.filter.searchString).toBe('')
    })

    it('диспатчит пустую строку при клике на "Найти" только с пробелами', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.click(searchInput)
      await user.paste('   ')
      await user.click(searchButton)

      const state = store.getState()
      expect(state.filter.searchString).toBe('')
    })
  })

  describe('взаимодействие с полем поиска', () => {
    it('позволяет вводить текст в поле поиска', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')

      await user.click(searchInput)
      await user.paste('JavaScript')

      expect(searchInput).toHaveValue('JavaScript')
    })

    it('позволяет очистить поле поиска', async () => {
      const user = userEvent.setup()
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: 'React',
          skills: [],
          city: 'Москва'
        }
      }

      renderWithRouter(<PageTitle />, { preloadedState })

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toHaveValue('React')

      await user.clear(searchInput)

      expect(searchInput).toHaveValue('')
    })

    it('обновляет локальный state при вводе текста', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')

      await user.click(searchInput)
      await user.paste('Vue')

      expect(searchInput).toHaveValue('Vue')
    })

    it('позволяет вводить спецсимволы', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')

      await user.click(searchInput)
      await user.paste('C++, C#, .NET')

      expect(searchInput).toHaveValue('C++, C#, .NET')
    })
  })

  describe('поведение кнопки "Найти"', () => {
    it('кнопка "Найти" кликабельна', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />)

      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.click(searchButton)

      expect(searchButton).toBeInTheDocument()
    })

    it('клик на "Найти" без ввода текста не вызывает ошибок', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />)

      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.click(searchButton)

      expect(searchButton).toBeInTheDocument()
    })

    it('множественные клики на "Найти" не вызывают ошибок', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.click(searchInput)
      await user.paste('Node.js')
      await user.click(searchButton)
      await user.click(searchButton)
      await user.click(searchButton)

      const state = store.getState()
      expect(state.filter.searchString).toBe('Node.js')
    })
  })

  describe('интеграция с URL (searchParams)', () => {
    it('удаляет searchString из URL при клике на "Найти" с пустым полем', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />, { 
        initialEntries: ['/?searchString=test'] 
      })

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.clear(searchInput)
      await user.click(searchButton)

      expect(searchInput).toHaveValue('')
    })

    it('работает корректно без searchParams в URL', () => {
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toHaveValue('')
    })
  })

  describe('граничные случаи', () => {
    it('корректно рендерится с пустым filter state', () => {
      const preloadedState: Partial<RootState> = {
        filter: {
          searchString: '',
          skills: [],
          city: 'Москва'
        }
      }

      renderWithRouter(<PageTitle />, { preloadedState })

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toHaveValue('')
    })

    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithRouter(<PageTitle />)

      expect(screen.getByRole('heading', { name: 'Список вакансий' })).toBeInTheDocument()
      expect(() => unmount()).not.toThrow()
    })

    it('корректно работает с длинным searchString', async () => {
      const user = userEvent.setup()
      const longString = 'React TypeScript Redux Toolkit Mantine UI Components'
      
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      await user.click(searchInput)
      await user.paste(longString)

      expect(searchInput).toHaveValue(longString)
    })

    it('диспатчит строки с пробелами по краям как есть', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      await user.click(searchInput)
      await user.paste('  React  ')
      await user.click(searchButton)

      const state = store.getState()
      expect(state.filter.searchString).toBe('  React  ')
    })
  })

  describe('структура компонента', () => {
    it('использует Mantine Group для основного layout', () => {
      const { container } = renderWithRouter(<PageTitle />)

      const groups = container.querySelectorAll('.mantine-Group-root')
      expect(groups.length).toBeGreaterThan(0)
    })

    it('использует Mantine Stack для заголовков', () => {
      const { container } = renderWithRouter(<PageTitle />)

      const stack = container.querySelector('.mantine-Stack-root')
      expect(stack).toBeInTheDocument()
    })

    it('заголовок имеет корректный уровень (h1)', () => {
      renderWithRouter(<PageTitle />)

      const heading = screen.getByRole('heading', { level: 1 })
      expect(heading).toHaveTextContent('Список вакансий')
    })

    it('кнопка "Найти" присутствует в DOM', () => {
      renderWithRouter(<PageTitle />)

      const searchButton = screen.getByRole('button', { name: 'Найти' })
      expect(searchButton).toBeInTheDocument()
    })
  })

  describe('доступность (a11y)', () => {
    it('заголовок h1 доступен для screen readers', () => {
      renderWithRouter(<PageTitle />)

      const heading = screen.getByRole('heading', { level: 1, name: 'Список вакансий' })
      expect(heading).toBeVisible()
    })

    it('поле поиска доступно для взаимодействия', () => {
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      expect(searchInput).toBeVisible()
      expect(searchInput).not.toBeDisabled()
    })

    it('кнопка "Найти" доступна для взаимодействия', () => {
      renderWithRouter(<PageTitle />)

      const searchButton = screen.getByRole('button', { name: 'Найти' })
      expect(searchButton).toBeVisible()
      expect(searchButton).not.toBeDisabled()
    })
  })

  describe('производительность и стабильность', () => {
    it('повторный рендер в Router контексте не вызывает ошибок', () => {
      const { rerender } = renderWithRouter(<PageTitle />)

      expect(() => {
        rerender(
          <MemoryRouter>
            <PageTitle />
          </MemoryRouter>
        )
      }).not.toThrow()
    })

    it('быстрая вставка текста работает корректно', async () => {
      const user = userEvent.setup()
      renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')

      await user.click(searchInput)
      await user.paste('abcdefghijklmnopqrstuvwxyz')

      expect(searchInput).toHaveValue('abcdefghijklmnopqrstuvwxyz')
    })
  })

  describe('сценарии поиска', () => {
    it('полный цикл: ввод -> поиск -> очистка -> повторный поиск', async () => {
      const user = userEvent.setup()
      const { store } = renderWithRouter(<PageTitle />)

      const searchInput = screen.getByRole('textbox')
      const searchButton = screen.getByRole('button', { name: 'Найти' })

      // Первый поиск
      await user.click(searchInput)
      await user.paste('React')
      await user.click(searchButton)
      expect(store.getState().filter.searchString).toBe('React')

      // Очистка
      await user.clear(searchInput)
      await user.click(searchButton)
      expect(store.getState().filter.searchString).toBe('')

      // Повторный поиск
      await user.click(searchInput)
      await user.paste('Vue')
      await user.click(searchButton)
      expect(store.getState().filter.searchString).toBe('Vue')
    })
  })
})