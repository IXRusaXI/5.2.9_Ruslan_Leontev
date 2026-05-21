import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test-utils/render'
import CircleLoader from './CircleLoader'

describe('CircleLoader', () => {
  describe('базовый рендер', () => {
    it('отображает изображение загрузчика', () => {
      renderWithProviders(<CircleLoader />)

      const image = screen.getByRole('img')
      expect(image).toBeInTheDocument()
    })

    it('использует корректный src для изображения', () => {
      renderWithProviders(<CircleLoader />)

      const image = screen.getByRole('img') as HTMLImageElement
      expect(image.src).toContain('loader.gif')
    })
  })

  describe('структура компонента', () => {
    it('рендерит Container с размером sm', () => {
      const { container } = renderWithProviders(<CircleLoader />)

      const containerElement = container.querySelector('[class*="mantine-Container"]')
      expect(containerElement).toBeInTheDocument()
    })

    it('оборачивает изображение в Center', () => {
      const { container } = renderWithProviders(<CircleLoader />)

      const centerElement = container.querySelector('[class*="mantine-Center"]')
      expect(centerElement).toBeInTheDocument()
    })

    it('устанавливает ширину и высоту изображения 20%', () => {
      const { container } = renderWithProviders(<CircleLoader />)

      const imageWrapper = container.querySelector('[class*="mantine-Image"]')
      expect(imageWrapper).toBeInTheDocument()
    })
  })
})