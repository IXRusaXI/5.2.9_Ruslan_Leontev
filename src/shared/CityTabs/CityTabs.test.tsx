import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils/render'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import CityTabs from './CityTabs'
import { type ReactNode } from 'react'

vi.mock('./../../widgets/VacancyList/VacancyList', () => ({
  default: () => <div data-testid="vacancy-list">VacancyList</div>,
}))

function LocationDisplay() {
  const location = useLocation()
  return <div data-testid="location-display">{location.pathname + location.search}</div>
}

function renderWithRouter(
  ui: ReactNode,
  {
    initialRoute = '/vacancies/moscow',
    preloadedState = {},
  }: {
    initialRoute?: string
    preloadedState?: any
  } = {}
) {
  return renderWithProviders(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="/vacancies/:city" element={
          <>
            {ui}
            <LocationDisplay />
          </>
        } />
      </Routes>
    </MemoryRouter>,
    { preloadedState }
  )
}

describe('CityTabs', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('базовый рендер', () => {
    it('отображает табы Москва и Санкт-Петербург', () => {
      renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      expect(screen.getByRole('tab', { name: 'Москва' })).toBeInTheDocument()
      expect(screen.getByRole('tab', { name: 'Санкт‑Петербург' })).toBeInTheDocument()
    })

    it('отображает активный таб Москва из Redux state', () => {
      renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const moscowTab = screen.getByRole('tab', { name: 'Москва' })
      expect(moscowTab).toHaveAttribute('aria-selected', 'true')
    })

    it('отображает активный таб Санкт-Петербург из Redux state', () => {
      renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Санкт‑Петербург',
            searchString: '',
            skills: [],
          },
        },
      })

      const spbTab = screen.getByRole('tab', { name: 'Санкт‑Петербург' })
      expect(spbTab).toHaveAttribute('aria-selected', 'true')
    })

    it('отображает VacancyList в активной панели', () => {
      renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const visiblePanel = screen.getByRole('tabpanel', { name: /москва/i })
      expect(within(visiblePanel).getByTestId('vacancy-list')).toBeInTheDocument()
    })

    it('применяет класс city-tabs к компоненту Tabs', () => {
      const { container } = renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const tabs = container.querySelector('.city-tabs')
      expect(tabs).toBeInTheDocument()
    })
  })

  describe('навигация при клике на табы', () => {
    it('навигирует на /vacancies/moscow при клике на таб Москва', async () => {
      const user = userEvent.setup()
      
      renderWithRouter(<CityTabs />, {
        initialRoute: '/vacancies/petersburg',
        preloadedState: {
          filter: {
            city: 'Санкт‑Петербург',
            searchString: '',
            skills: [],
          },
        },
      })

      const moscowTab = screen.getByRole('tab', { name: 'Москва' })
      await user.click(moscowTab)

      expect(screen.getByTestId('location-display')).toHaveTextContent('/vacancies/moscow')
    })

    it('навигирует на /vacancies/petersburg при клике на таб Санкт-Петербург', async () => {
      const user = userEvent.setup()
      
      renderWithRouter(<CityTabs />, {
        initialRoute: '/vacancies/moscow',
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const spbTab = screen.getByRole('tab', { name: 'Санкт‑Петербург' })
      await user.click(spbTab)

      expect(screen.getByTestId('location-display')).toHaveTextContent('/vacancies/petersburg')
    })

    it('сохраняет searchParams при навигации между табами', async () => {
      const user = userEvent.setup()
      
      renderWithRouter(<CityTabs />, {
        initialRoute: '/vacancies/moscow?page=2&salary=100000',
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const spbTab = screen.getByRole('tab', { name: 'Санкт‑Петербург' })
      await user.click(spbTab)

      expect(screen.getByTestId('location-display')).toHaveTextContent('/vacancies/petersburg?page=2&salary=100000')
    })
  })

  describe('отображение контента для разных городов', () => {
    it('отображает активную панель для города Москва', () => {
      renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const moscowTab = screen.getByRole('tab', { name: 'Москва' })
      expect(moscowTab).toHaveAttribute('aria-selected', 'true')
      
      const moscowPanel = screen.getByRole('tabpanel', { name: /москва/i })
      expect(moscowPanel).not.toHaveStyle({ display: 'none' })
    })

    it('отображает активную панель для города Санкт-Петербург', () => {
      renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Санкт‑Петербург',
            searchString: '',
            skills: [],
          },
        },
      })

      const spbTab = screen.getByRole('tab', { name: 'Санкт‑Петербург' })
      expect(spbTab).toHaveAttribute('aria-selected', 'true')
      
      const spbPanel = screen.getByRole('tabpanel', { name: /санкт/i })
      expect(spbPanel).not.toHaveStyle({ display: 'none' })
    })
  })

  describe('стилизация', () => {
    it('применяет ширину 67% к компоненту Tabs', () => {
      const { container } = renderWithRouter(<CityTabs />, {
        preloadedState: {
          filter: {
            city: 'Москва',
            searchString: '',
            skills: [],
          },
        },
      })

      const tabsRoot = container.querySelector('.mantine-Tabs-root')
      expect(tabsRoot).toHaveStyle({ width: '67%' })
    })
  })
})