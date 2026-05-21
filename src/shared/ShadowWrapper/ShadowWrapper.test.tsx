import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test-utils/render'
import ShadowWrapper from './ShadowWrapper'

describe('ShadowWrapper', () => {
  describe('базовый рендер', () => {
    it('отображает переданные children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <div>Test content</div>
        </ShadowWrapper>
      )

      expect(screen.getByText('Test content')).toBeInTheDocument()
    })

    it('рендерит Mantine Card компонент', () => {
      const { container } = renderWithProviders(
        <ShadowWrapper>
          <div>Content</div>
        </ShadowWrapper>
      )

      const card = container.querySelector('.mantine-Card-root')
      expect(card).toBeInTheDocument()
    })

    it('применяет box-shadow стиль', () => {
      const { container } = renderWithProviders(
        <ShadowWrapper>
          <div>Content</div>
        </ShadowWrapper>
      )

      const card = container.querySelector('.mantine-Card-root')
      expect(card).toHaveStyle({ boxShadow: '0 2px 6px rgba(15, 15, 16, 0.35)' })
    })
  })

  describe('взаимодействие с children', () => {
    it('отображает текстовый контент в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          Simple text content
        </ShadowWrapper>
      )

      expect(screen.getByText('Simple text content')).toBeInTheDocument()
    })

    it('отображает несколько элементов в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <div>First element</div>
          <div>Second element</div>
          <div>Third element</div>
        </ShadowWrapper>
      )

      expect(screen.getByText('First element')).toBeInTheDocument()
      expect(screen.getByText('Second element')).toBeInTheDocument()
      expect(screen.getByText('Third element')).toBeInTheDocument()
    })

    it('отображает вложенные элементы в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <div>
            <span>Nested content</span>
            <p>Paragraph</p>
          </div>
        </ShadowWrapper>
      )

      expect(screen.getByText('Nested content')).toBeInTheDocument()
      expect(screen.getByText('Paragraph')).toBeInTheDocument()
    })

    it('отображает сложные React-компоненты в children', () => {
      const ComplexComponent = () => (
        <div>
          <h1>Title</h1>
          <p>Description</p>
          <button>Action</button>
        </div>
      )

      renderWithProviders(
        <ShadowWrapper>
          <ComplexComponent />
        </ShadowWrapper>
      )

      expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument()
      expect(screen.getByText('Description')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
    })

    it('отображает интерактивные элементы в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <button>Click me</button>
          <input placeholder="Type here" />
        </ShadowWrapper>
      )

      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
      expect(screen.getByPlaceholderText('Type here')).toBeInTheDocument()
    })
  })

  describe('граничные случаи', () => {
    it('корректно обрабатывает пустую строку как children', () => {
      const { container } = renderWithProviders(
        <ShadowWrapper>
          {''}
        </ShadowWrapper>
      )

      const card = container.querySelector('.mantine-Card-root')
      expect(card).toBeInTheDocument()
    })

    it('корректно отображает число 0 как children', () => {
      renderWithProviders(
        <ShadowWrapper>
          {0}
        </ShadowWrapper>
      )

      expect(screen.getByText('0')).toBeInTheDocument()
    })

    it('корректно обрабатывает false как children', () => {
      const { container } = renderWithProviders(
        <ShadowWrapper>
          {false}
        </ShadowWrapper>
      )

      const card = container.querySelector('.mantine-Card-root')
      expect(card).toBeInTheDocument()
      expect(card?.textContent).toBe('')
    })

    it('корректно обрабатывает null как children', () => {
      const { container } = renderWithProviders(
        <ShadowWrapper>
          {null}
        </ShadowWrapper>
      )

      const card = container.querySelector('.mantine-Card-root')
      expect(card).toBeInTheDocument()
      expect(card?.textContent).toBe('')
    })

    it('корректно отображает массив элементов как children', () => {
      renderWithProviders(
        <ShadowWrapper>
          {['First', 'Second', 'Third'].map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </ShadowWrapper>
      )

      expect(screen.getByText('First')).toBeInTheDocument()
      expect(screen.getByText('Second')).toBeInTheDocument()
      expect(screen.getByText('Third')).toBeInTheDocument()
    })

    it('корректно обрабатывает условный рендеринг в children', () => {
      const showContent = true
      renderWithProviders(
        <ShadowWrapper>
          {showContent && <div>Conditional content</div>}
          {!showContent && <div>Hidden content</div>}
        </ShadowWrapper>
      )

      expect(screen.getByText('Conditional content')).toBeInTheDocument()
      expect(screen.queryByText('Hidden content')).not.toBeInTheDocument()
    })
  })

  describe('структура и стилизация', () => {
    it('корректно размонтируется без ошибок', () => {
      const { unmount } = renderWithProviders(
        <ShadowWrapper>
          <div>Content</div>
        </ShadowWrapper>
      )

      expect(screen.getByText('Content')).toBeInTheDocument()
      expect(() => unmount()).not.toThrow()
    })

    it('может быть отрендерен несколько раз подряд', () => {
      const { unmount } = renderWithProviders(
        <ShadowWrapper>
          <div>First render</div>
        </ShadowWrapper>
      )

      expect(screen.getByText('First render')).toBeInTheDocument()
      unmount()

      renderWithProviders(
        <ShadowWrapper>
          <div>Second render</div>
        </ShadowWrapper>
      )

      expect(screen.getByText('Second render')).toBeInTheDocument()
    })
  })

  describe('доступность (a11y)', () => {
    it('children доступны для скринридеров', () => {
      renderWithProviders(
        <ShadowWrapper>
          <button aria-label="Accessible button">Click</button>
        </ShadowWrapper>
      )

      const button = screen.getByRole('button', { name: 'Accessible button' })
      expect(button).toBeVisible()
    })

    it('заголовки в children доступны через role="heading"', () => {
      renderWithProviders(
        <ShadowWrapper>
          <h1>Main heading</h1>
          <h2>Subheading</h2>
        </ShadowWrapper>
      )

      expect(screen.getByRole('heading', { level: 1, name: 'Main heading' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Subheading' })).toBeInTheDocument()
    })

    it('ссылки в children доступны через role="link"', () => {
      renderWithProviders(
        <ShadowWrapper>
          <a href="/test">Test link</a>
        </ShadowWrapper>
      )

      expect(screen.getByRole('link', { name: 'Test link' })).toBeInTheDocument()
    })
  })

  describe('интеграция с различными типами контента', () => {
    it('отображает формы в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <form>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" />
            <button type="submit">Submit</button>
          </form>
        </ShadowWrapper>
      )

      expect(screen.getByLabelText('Email')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument()
    })

    it('отображает списки в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
            <li>Item 3</li>
          </ul>
        </ShadowWrapper>
      )

      expect(screen.getByText('Item 1')).toBeInTheDocument()
      expect(screen.getByText('Item 2')).toBeInTheDocument()
      expect(screen.getByText('Item 3')).toBeInTheDocument()
    })

    // Проверяет, что компонент рендерит таблицы
    it('отображает таблицы в children', () => {
      renderWithProviders(
        <ShadowWrapper>
          <table>
            <thead>
              <tr>
                <th>Header 1</th>
                <th>Header 2</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cell 1</td>
                <td>Cell 2</td>
              </tr>
            </tbody>
          </table>
        </ShadowWrapper>
      )

      expect(screen.getByRole('table')).toBeInTheDocument()
      expect(screen.getByText('Header 1')).toBeInTheDocument()
      expect(screen.getByText('Cell 1')).toBeInTheDocument()
    })
  })
})