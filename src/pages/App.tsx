import { createHashRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from "react-router-dom"
import Layout from "./layout/layoutPage"
import List from "./main/vacancyListPage"
import VacancyPage from "./vacancy/vacancyPage"
import ErrorPage from "./error/ErrorPage"
import { vacanciesLoader } from "../tools/loaders/vacanciesLoader"
import CircleLoader from "../shared/CircleLoader/CircleLoader"

const routes = createRoutesFromElements(
        <Route path="/" element={<Layout />} loader={vacanciesLoader} hydrateFallbackElement={<CircleLoader />}>
          <Route 
            path="" 
            element={<Navigate to="/vacancies/moscow" replace />}
          />
          <Route
            path="/vacancies"
            element={<Navigate to="/vacancies/moscow" replace />}
          />
          <Route path="/vacancies/moscow" element={<List city="Москва" />} />
          <Route path="/vacancies/petersburg" element={<List city="Санкт‑Петербург" />} />
          <Route path="vacancy/:id" element={<VacancyPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
)

const router = createHashRouter(routes)

function App() {
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
