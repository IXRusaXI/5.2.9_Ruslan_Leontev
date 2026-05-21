import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import { renderWithProviders } from '../../test-utils/render';
import VacancyList from './VacancyList';
import type { Vacancy as VacancyType } from '../../pages/types/types';

const createVacancy = (overrides: Partial<VacancyType> = {}): VacancyType => ({
  id: '1',
  name: 'Frontend‑разработчик',
  salary: {
    from: 100000,
    to: 150000,
    currency: 'RUR',
    gross: true,
  },
  area: {
    id: 'area-001',
    name: 'Москва',
  },
  experience: {
    id: 'exp-001',
    name: 'Нет опыта',
  },
  schedule: {
    id: 'schedule-001',
    name: 'Полный день',
  },
  employer: {
    id: 'employer-001',
    name: 'Tech Corp',
  },
  snippet: {
    requirement: 'React, TypeScript',
    responsibility: 'Разработка интерфейсов',
  },
  alternate_url: 'https://hh.ru/vacancy/1',
  description: 'Описание вакансии',
  ...overrides,
});

const basePageState = {
  total: 3,
  activePageList: [createVacancy()],
  activePageNumber: 1,
  pageLimit: 10,
};

function renderVacancyList(preloadedState: { page: typeof basePageState }) {
  return renderWithProviders(
    <MemoryRouter>
      <VacancyList />
    </MemoryRouter>,
    {
      // renderWithProviders типизирован под RootState, поэтому приводим явно:
      preloadedState: preloadedState as any,
    }
  );
}

describe('VacancyList – базовый рендер', () => {
  it('отображает список вакансий и элементы пагинации при непустом activePageList', () => {
    renderVacancyList({ page: basePageState });

    expect(
      screen.getByRole('heading', { level: 3, name: /Frontend‑разработчик/i })
    ).toBeInTheDocument();

    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '3' })).toBeInTheDocument();

    expect(
      screen.queryByText(/Вакансии по данному запросу не найдены/i)
    ).not.toBeInTheDocument();
  });

  it('отображает сообщение "не найдены", если activePageList пустой', () => {
    const state = {
      page: {
        ...basePageState,
        activePageList: [],
        total: 0,
      },
    };

    renderVacancyList(state);

    expect(
      screen.getByText(/Вакансии по данному запросу не найдены/i)
    ).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: '1' })).not.toBeInTheDocument();
  });
});

describe('VacancyList – рендер нескольких вакансий', () => {
  it('рендерит все вакансии из activePageList', () => {
    const vacancies: VacancyType[] = [
      createVacancy({ id: '1', name: 'Frontend‑разработчик' }),
      createVacancy({ id: '2', name: 'Backend‑разработчик' }),
      createVacancy({ id: '3', name: 'QA‑инженер' }),
    ];

    const state = {
      page: {
        ...basePageState,
        activePageList: vacancies,
        total: 3,
      },
    };

    renderVacancyList(state);

    expect(
      screen.getByRole('heading', { level: 3, name: /Frontend‑разработчик/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Backend‑разработчик/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /QA‑инженер/i })
    ).toBeInTheDocument();
  });
});

describe('VacancyList – поведение пагинации и связь с Redux', () => {
  it('использует activePageNumber из Redux как текущую страницу', () => {
    const state = {
      page: {
        ...basePageState,
        activePageNumber: 2,
        total: 3,
      },
    };

    renderVacancyList(state);

    const currentPageButton = screen.getByRole('button', { name: '2' });
    expect(currentPageButton).toHaveAttribute('aria-current', 'page');
  });

  it('использует total из Redux для количества страниц', () => {
    const state = {
      page: {
        ...basePageState,
        total: 5,
      },
    };

    renderVacancyList(state);

    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '5' })).toBeInTheDocument();
  });

  it('меняет активную страницу при клике по Pagination', async () => {
    const user = userEvent.setup();

    const state = {
      page: {
        ...basePageState,
        activePageNumber: 1,
        total: 3,
      },
    };

    const { store } = renderWithProviders(
      <MemoryRouter>
        <VacancyList />
      </MemoryRouter>,
      {
        preloadedState: state as any,
      }
    );

    const page2Button = screen.getByRole('button', { name: '2' });
    await user.click(page2Button);

    const newState = store.getState() as any;
    expect(newState.page.activePageNumber).toBe(2);
  });
});