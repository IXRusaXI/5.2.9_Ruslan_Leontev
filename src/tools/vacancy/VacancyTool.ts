import { useAppSelector } from "../../store/typedHooks";

export function getVacancyById(id: string) {
  const allVacancies = useAppSelector((state) => state.vacancy.all);
  console.log('Все вакансии', allVacancies)

  return allVacancies.find((vacancy) => vacancy.id === id);
}