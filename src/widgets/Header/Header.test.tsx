import { describe, it, expect } from 'vitest'
import { renderWithProviders } from '../../test-utils/render'
import { Header } from './Header'

describe('Header', () => {
  describe('базовый рендер', () => {
    it('рендерит header элемент', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
    })

    it('отображает Logo компонент', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
      expect(header?.children.length).toBeGreaterThan(0)
    })

    it('отображает MainMenu компонент', () => {
      const { container } = renderWithProviders(<Header />)

      const menu = container.querySelector('.mantine-Group-root')
      expect(menu).toBeInTheDocument()
    })

    it('имеет тень (box-shadow)', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toHaveStyle({ boxShadow: '0 2px 6px rgba(15, 15, 16, 0.35)' })
    })

    it('имеет position relative', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toHaveStyle({ position: 'relative' })
    })
  })

  describe('структура компонента', () => {
    it('использует семантический тег <header>', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header?.tagName).toBe('HEADER')
    })

    it('MainMenu рендерится внутри Header', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      const menu = header?.querySelector('.mantine-Group-root')
      expect(menu).toBeInTheDocument()
    })

    it('header содержит дочерние элементы (Logo и MainMenu)', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header?.children.length).toBeGreaterThanOrEqual(2)
    })
  })

  describe('стилизация', () => {
    it('header присутствует в DOM', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
    })

    it('применяет все inline стили корректно', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toHaveStyle({
        boxShadow: '0 2px 6px rgba(15, 15, 16, 0.35)',
        position: 'relative'
      })
    })
  })

  describe('доступность (a11y)', () => {
    it('header является семантическим landmark элементом', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
      expect(header?.tagName).toBe('HEADER')
    })

    it('Header видим на странице', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeVisible()
    })

    it('дочерние элементы Header видимы', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeVisible()
      expect(header?.children.length).toBeGreaterThan(0)
    })
  })

  describe('интеграция компонентов', () => {
    it('Logo и MainMenu рендерятся одновременно', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      const menu = container.querySelector('.mantine-Group-root')

      expect(header?.children.length).toBeGreaterThanOrEqual(2)
      expect(menu).toBeInTheDocument()
    })

    it('header содержит несколько дочерних элементов', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      const children = Array.from(header?.children || [])

      expect(children.length).toBeGreaterThanOrEqual(2)
    })
  })

  describe('граничные случаи', () => {
    it('корректно размонтируется без ошибок', () => {
      const { unmount, container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
      expect(() => unmount()).not.toThrow()
    })

    it('может быть отрендерен несколько раз подряд', () => {
      const { unmount: unmount1, container: container1 } = renderWithProviders(<Header />)
      expect(container1.querySelector('header')).toBeInTheDocument()
      unmount1()

      const { container: container2 } = renderWithProviders(<Header />)
      expect(container2.querySelector('header')).toBeInTheDocument()
    })

    it('рендерится без передачи пропов', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      expect(header).toBeInTheDocument()
    })
  })

  describe('взаимодействие с дочерними компонентами', () => {
    it('MainMenu использует Mantine Group', () => {
      const { container } = renderWithProviders(<Header />)

      const group = container.querySelector('.mantine-Group-root')
      expect(group).toBeInTheDocument()
    })

    it('все компоненты рендерятся внутри header', () => {
      const { container } = renderWithProviders(<Header />)

      const header = container.querySelector('header')
      const menu = header?.querySelector('.mantine-Group-root')

      expect(header).toBeInTheDocument()
      expect(menu).toBeInTheDocument()
    })
  })

  describe('производительность и стабильность', () => {
    it('рендерится без задержек', () => {
      const start = performance.now()
      renderWithProviders(<Header />)
      const end = performance.now()

      expect(end - start).toBeLessThan(100)
    })

    it('повторный рендер не вызывает ошибок', () => {
      const { rerender } = renderWithProviders(<Header />)

      expect(() => rerender(<Header />)).not.toThrow()
      expect(() => rerender(<Header />)).not.toThrow()
    })

    it('корректно очищает ресурсы при размонтировании', () => {
      const { unmount, container } = renderWithProviders(<Header />)

      const initialChildCount = container.children.length
      unmount()

      expect(container.children.length).toBeLessThan(initialChildCount)
    })
  })

  describe('консистентность рендера', () => {
    it('структура DOM остаётся стабильной при повторных рендерах', () => {
      const { container: container1 } = renderWithProviders(<Header />)
      const html1 = container1.innerHTML

      const { container: container2 } = renderWithProviders(<Header />)
      const html2 = container2.innerHTML

      expect(html1).toBeTruthy()
      expect(html2).toBeTruthy()
      expect(html1.length).toBe(html2.length)
    })

    it('все дочерние компоненты рендерятся при каждом рендере', () => {
      const { container, rerender } = renderWithProviders(<Header />)

      const header1 = container.querySelector('header')
      const menu1 = container.querySelector('.mantine-Group-root')
      expect(header1).toBeInTheDocument()
      expect(menu1).toBeInTheDocument()

      rerender(<Header />)

      const header2 = container.querySelector('header')
      const menu2 = container.querySelector('.mantine-Group-root')
      expect(header2).toBeInTheDocument()
      expect(menu2).toBeInTheDocument()
    })
  })
})