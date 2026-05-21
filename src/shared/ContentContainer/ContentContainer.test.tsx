// src/shared/ContentContainer/ContentContainer.test.tsx
import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test-utils/render'
import ContentContainer from './ContentContainer'

describe('ContentContainer', () => {
  describe('базовый рендер', () => {
    it('отображает переданные children', () => {
      renderWithProviders(
        <ContentContainer>
          <div data-testid="test-child">Test Content</div>
        </ContentContainer>
      )

      expect(screen.getByTestId('test-child')).toBeInTheDocument()
      expect(screen.getByText('Test Content')).toBeInTheDocument()
    })

    it('отображает Mantine Container с классом mantine-Container-root', () => {
      const { container } = renderWithProviders(
        <ContentContainer>
          <p>Content</p>
        </ContentContainer>
      )

      const mantineContainer = container.querySelector('.mantine-Container-root')
      expect(mantineContainer).toBeInTheDocument()
    })
  })

  describe('отображение различных типов children', () => {
    it('отображает текстовый контент', () => {
      renderWithProviders(
        <ContentContainer>
          Simple text content
        </ContentContainer>
      )

      expect(screen.getByText('Simple text content')).toBeInTheDocument()
    })

    it('отображает множественные дочерние элементы', () => {
      renderWithProviders(
        <ContentContainer>
          <h1>Title</h1>
          <p>Paragraph</p>
          <button>Button</button>
        </ContentContainer>
      )

      expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument()
      expect(screen.getByText('Paragraph')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Button' })).toBeInTheDocument()
    })

    it('отображает вложенную структуру компонентов', () => {
      renderWithProviders(
        <ContentContainer>
          <div>
            <section>
              <article>Nested content</article>
            </section>
          </div>
        </ContentContainer>
      )

      expect(screen.getByText('Nested content')).toBeInTheDocument()
    })

    it('отображает React-элементы с различными пропами', () => {
      renderWithProviders(
        <ContentContainer>
          <img src="test.jpg" alt="Test image" />
          <a href="/test">Test link</a>
        </ContentContainer>
      )

      expect(screen.getByAltText('Test image')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Test link' })).toBeInTheDocument()
    })
  })

  describe('граничные случаи', () => {
    it('корректно обрабатывает пустой children (null)', () => {
      const { container } = renderWithProviders(
        <ContentContainer>
          {null}
        </ContentContainer>
      )

      const mantineContainer = container.querySelector('.mantine-Container-root')
      expect(mantineContainer).toBeInTheDocument()
    })

    it('корректно обрабатывает undefined children', () => {
      const { container } = renderWithProviders(
        <ContentContainer>
          {undefined}
        </ContentContainer>
      )

      const mantineContainer = container.querySelector('.mantine-Container-root')
      expect(mantineContainer).toBeInTheDocument()
    })

    it('корректно обрабатывает пустую строку как children', () => {
      const { container } = renderWithProviders(
        <ContentContainer>
          {''}
        </ContentContainer>
      )

      const mantineContainer = container.querySelector('.mantine-Container-root')
      expect(mantineContainer).toBeInTheDocument()
    })

    it('корректно обрабатывает булевые значения как children', () => {
      const { container } = renderWithProviders(
        <ContentContainer>
          {true}
          {false}
        </ContentContainer>
      )

      const mantineContainer = container.querySelector('.mantine-Container-root')
      expect(mantineContainer).toBeInTheDocument()

      expect(mantineContainer?.textContent).toBe('')
    })

    it('отображает массив children', () => {
      const items = ['Item 1', 'Item 2', 'Item 3']
      
      renderWithProviders(
        <ContentContainer>
          {items.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </ContentContainer>
      )

      expect(screen.getByText('Item 1')).toBeInTheDocument()
      expect(screen.getByText('Item 2')).toBeInTheDocument()
      expect(screen.getByText('Item 3')).toBeInTheDocument()
    })
  })

  describe('Mantine Container props', () => {
    it('применяет size="lg" к Mantine Container', () => {
      const { container } = renderWithProviders(
        <ContentContainer>
          <p>Content</p>
        </ContentContainer>
      )

      const mantineContainer = container.querySelector('.mantine-Container-root')
      expect(mantineContainer).toHaveAttribute('data-size', 'lg')
    })
  })
})