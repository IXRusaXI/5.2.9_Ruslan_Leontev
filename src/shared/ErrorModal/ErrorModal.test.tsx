import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '../../test-utils/render'
import ErrorModal from './ErrorModal'

const mockDispatch = vi.fn()

vi.mock('../../store/typedHooks', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../store/typedHooks')>()
  return {
    ...actual,
    useAppDispatch: () => mockDispatch,
  }
})

describe('ErrorModal', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockDispatch.mockClear()

    if (!document.getElementById('modal-root')) {
      const modalRoot = document.createElement('div')
      modalRoot.setAttribute('id', 'modal-root')
      document.body.appendChild(modalRoot)
    }
  })

  describe('базовый рендер', () => {
    it('отображает заголовок "Произошла ошибка"', () => {
      renderWithProviders(<ErrorModal />)

      expect(screen.getByRole('heading', { name: 'Произошла ошибка', level: 3 })).toBeInTheDocument()
    })

    it('отображает текст сообщения об ошибке', () => {
      renderWithProviders(<ErrorModal />)

      expect(screen.getByText('Отображен заранее заготовленный список вакансий')).toBeInTheDocument()
    })

    it('отображает кнопку закрытия модалки', () => {
      renderWithProviders(<ErrorModal />)

      const closeButton = screen.getByRole('button')
      expect(closeButton).toBeInTheDocument()
      expect(closeButton).toHaveClass('close-modal-btn')
    })

    it('отображает иконку закрытия в кнопке', () => {
      renderWithProviders(<ErrorModal />)

      const closeIcon = screen.getByRole('img')
      expect(closeIcon).toBeInTheDocument()
      expect(closeIcon).toHaveAttribute('src')
    })
  })

  describe('поведение кнопки закрытия', () => {
    it('вызывает dispatch при клике на кнопку закрытия', async () => {
      const user = userEvent.setup()
      renderWithProviders(<ErrorModal />)

      const closeButton = screen.getByRole('button')
      await user.click(closeButton)

      expect(mockDispatch).toHaveBeenCalledTimes(1)
    })

    it('кнопка закрытия доступна для взаимодействия', () => {
      renderWithProviders(<ErrorModal />)

      const closeButton = screen.getByRole('button')
      expect(closeButton).toBeEnabled()
    })

    it('вызывает dispatch при каждом клике', async () => {
      const user = userEvent.setup()
      renderWithProviders(<ErrorModal />)

      const closeButton = screen.getByRole('button')
      
      await user.click(closeButton)
      await user.click(closeButton)
      await user.click(closeButton)

      expect(mockDispatch).toHaveBeenCalledTimes(3)
    })
  })

  describe('стилизация модалки', () => {
    it('применяет класс close-modal-btn к кнопке закрытия', () => {
      renderWithProviders(<ErrorModal />)

      const closeButton = screen.getByRole('button')
      expect(closeButton).toHaveClass('close-modal-btn')
    })

    it('применяет размеры 30x30 к иконке закрытия', () => {
      renderWithProviders(<ErrorModal />)

      const closeIcon = screen.getByRole('img')
      expect(closeIcon).toHaveAttribute('width', '30')
      expect(closeIcon).toHaveAttribute('height', '30')
    })
  })

  describe('Portal рендеринг', () => {
    it('рендерится в #modal-root контейнер', () => {
      renderWithProviders(<ErrorModal />)

      const modalRoot = document.getElementById('modal-root')
      expect(modalRoot).toBeInTheDocument()

      const heading = screen.getByRole('heading', { name: 'Произошла ошибка' })
      expect(heading).toBeInTheDocument()
    })

    it('рендерится в body, если modal-root не существует', () => {
      // Удаляем modal-root
      const modalRoot = document.getElementById('modal-root')
      if (modalRoot) {
        modalRoot.remove()
      }

      renderWithProviders(<ErrorModal />)

      expect(screen.getByRole('heading', { name: 'Произошла ошибка' })).toBeInTheDocument()
    })
  })

  describe('layout и структура', () => {
    it('отображает заголовок и кнопку закрытия', () => {
      renderWithProviders(<ErrorModal />)

      const heading = screen.getByRole('heading', { name: 'Произошла ошибка' })
      const button = screen.getByRole('button')
      
      expect(heading).toBeInTheDocument()
      expect(button).toBeInTheDocument()
    })

    it('отображает текст сообщения об ошибке', () => {
      renderWithProviders(<ErrorModal />)

      const messageText = screen.getByText('Отображен заранее заготовленный список вакансий')
      expect(messageText).toBeInTheDocument()
    })

    it('содержит все основные элементы модалки', () => {
      renderWithProviders(<ErrorModal />)

      expect(screen.getByRole('heading', { level: 3 })).toBeInTheDocument()
      expect(screen.getByRole('button')).toBeInTheDocument()
      expect(screen.getByRole('img')).toBeInTheDocument()
      expect(screen.getByText(/заранее заготовленный список/i)).toBeInTheDocument()
    })
  })

  describe('доступность (a11y)', () => {
    it('использует h3 для заголовка (order={3})', () => {
      renderWithProviders(<ErrorModal />)

      const heading = screen.getByRole('heading', { level: 3 })
      expect(heading).toHaveTextContent('Произошла ошибка')
    })

    it('кнопка закрытия доступна через role="button"', () => {
      renderWithProviders(<ErrorModal />)

      const button = screen.getByRole('button')
      expect(button).toBeInTheDocument()
    })

    it('иконка закрытия доступна через role="img"', () => {
      renderWithProviders(<ErrorModal />)

      const image = screen.getByRole('img')
      expect(image).toBeInTheDocument()
    })
  })
})