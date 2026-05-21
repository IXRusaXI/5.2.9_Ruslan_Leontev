import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import { renderWithProviders } from '../../test-utils/render';
import { Vacancy } from './Vacancy';
import type { Vacancy as VacancyType } from '../../pages/types/types';

function renderVacancy(vacancy: VacancyType) {
  return renderWithProviders(
    <MemoryRouter>
      <Vacancy vacancy={vacancy} />
    </MemoryRouter>
  );
}

const baseVacancy: VacancyType = {
  id: '123',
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
  alternate_url: 'https://hh.ru/vacancy/123',
  description: 'Описание вакансии',
};

describe('Vacancy – базовый рендер', () => {
  it('отображает название вакансии, зарплату, опыт, компанию и город', () => {
    renderVacancy(baseVacancy);

    expect(
      screen.getByRole('heading', { level: 3, name: /Frontend‑разработчик/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/100000 - 150000/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Нет опыта/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText('Москва')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Tech Corp')
    ).toBeInTheDocument();
  });

  it('отображает кнопки "Смотреть вакансию" и "Откликнуться"', () => {
    renderVacancy(baseVacancy);

    const viewButton = screen.getByRole('button', { name: /Смотреть вакансию/i });
    const respondButton = screen.getByRole('button', { name: /Откликнуться/i });

    expect(viewButton).toBeInTheDocument();
    expect(respondButton).toBeInTheDocument();
  });

  it('ссылка "Смотреть вакансию" ведет на корректный путь', () => {
    renderVacancy(baseVacancy);

    const link = screen.getByRole('link', { name: /Смотреть вакансию/i });
    expect(link).toHaveAttribute('href', '/vacancy/123');
  });
});

describe('Vacancy – отображение зарплаты при разных комбинациях from/to', () => {
  it('показывает "От X ₽", если задан только from', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      salary: {
        from: 80000,
        to: null,
        currency: 'RUR',
        gross: true,
      },
    };

    renderVacancy(vacancy);

    expect(screen.getByText(/От 80000/i)).toBeInTheDocument();
    expect(screen.queryByText(/80000 -/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/До 80000/i)).not.toBeInTheDocument();
  });

  it('показывает "До X ₽", если задан только to', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      salary: {
        from: null,
        to: 120000,
        currency: 'RUR',
        gross: true,
      },
    };

    renderVacancy(vacancy);

    expect(screen.getByText(/До 120000/i)).toBeInTheDocument();
    expect(screen.queryByText(/120000 -/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/От 120000/i)).not.toBeInTheDocument();
  });

  it('показывает диапазон "from - to ₽", если заданы оба значения', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      salary: {
        from: 50000,
        to: 90000,
        currency: 'RUR',
        gross: false,
      },
    };

    renderVacancy(vacancy);

    expect(screen.getByText(/50000 - 90000/i)).toBeInTheDocument();
  });

  it('не показывает блок зарплаты, если salary отсутствует', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      salary: undefined as unknown as VacancyType['salary'],
    };

    renderVacancy(vacancy);

    expect(screen.queryByText(/От /i)).not.toBeInTheDocument();
    expect(screen.queryByText(/До /i)).not.toBeInTheDocument();
    expect(screen.queryByText(/₽/i)).not.toBeInTheDocument();
  });
});

describe('Vacancy – отображение бейджа расписания', () => {
  it('показывает бейдж "Полный день"', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      schedule: {
        id: 'schedule-001',
        name: 'Полный день',
      },
    };

    renderVacancy(vacancy);

    const badge = screen.getByText('Полный день');
    expect(badge).toBeInTheDocument();
  });

  it('показывает бейдж "Удаленная работа"', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      schedule: {
        id: 'schedule-002',
        name: 'Удаленная работа',
      },
    };

    renderVacancy(vacancy);

    const badge = screen.getByText('Удаленная работа');
    expect(badge).toBeInTheDocument();
  });

  it('показывает бейдж "Гибкий график"', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      schedule: {
        id: 'schedule-003',
        name: 'Гибкий график',
      },
    };

    renderVacancy(vacancy);

    const badge = screen.getByText('Гибкий график');
    expect(badge).toBeInTheDocument();
  });

  it('не отображает бейдж расписания, если schedule отсутствует', () => {
    const vacancy: VacancyType = {
      ...baseVacancy,
      schedule: null,
    };

    renderVacancy(vacancy);

    expect(screen.queryByText('Полный день')).not.toBeInTheDocument();
    expect(screen.queryByText('Удаленная работа')).not.toBeInTheDocument();
    expect(screen.queryByText('Гибкий график')).not.toBeInTheDocument();
  });
});

describe('Vacancy – взаимодействие пользователя', () => {
  it('клик по "Смотреть вакансию" возможен и ссылка имеет корректный href', async () => {
    const user = userEvent.setup();
    renderVacancy(baseVacancy);

    const link = screen.getByRole('link', { name: /Смотреть вакансию/i });
    expect(link).toHaveAttribute('href', '/vacancy/123');

    await user.click(link);
  });

  it('кнопка "Откликнуться" кликабельна', async () => {
    const user = userEvent.setup();
    renderVacancy(baseVacancy);

    const button = screen.getByRole('button', { name: /Откликнуться/i });
    await user.click(button);

    expect(button).toBeInTheDocument();
  });
});