import { Box } from '@mantine/core';
import { Header } from '../../widgets/Header/Header';
import { Outlet, useLoaderData } from 'react-router-dom';
import { useEffect } from 'react';
import { vacanciesActions } from '../../store/slices/vacancies/vacanciesSlice';
import { useAppDispatch } from '../../store/typedHooks';
import { errorActions } from '../../store/slices/error/errorSlice';

function Layout() {
  const dispatch = useAppDispatch();
  const { vacancies, error } = useLoaderData();

  useEffect(() => {
    console.log(vacancies)
    dispatch(vacanciesActions.setAllVacancies(vacancies))
  }, [vacancies])

  useEffect(() => {
    if (error) dispatch(errorActions.showError())
  }, [error])

  return (
    <Box mih='100vh'>
      <Header />

      <Outlet />
    </ Box>
  )
}

export default Layout
