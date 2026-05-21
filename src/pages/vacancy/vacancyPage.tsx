import { useParams } from "react-router-dom";
import { Vacancy as VacancyCard } from "../../widgets/Vacancy/Vacancy"
import { Container, Title, Text } from "@mantine/core";
import ShadowWrapper from "../../shared/ShadowWrapper/ShadowWrapper";
import { useAppSelector } from "../../store/typedHooks";
import ErrorPage from "../error/ErrorPage";

function VacancyPage() {
    const { id } = useParams();
    const allVacancies = useAppSelector((state) => state.vacancy.all);
    let vacancy = allVacancies.find((vacancy) => vacancy.id === id);

    return (<>
        {vacancy && <Container size="sm" py="lg">
            <VacancyCard
                key={id}
                vacancy={vacancy}
            />
        </Container>}
        
        {vacancy && <Container size="sm" py="lg">
            <ShadowWrapper>
                <Title order={3}>Компания</Title>
                <Text mb='xl'>{vacancy.employer?.employerDescription}</Text>
                <Title order={4}>О проекте:</Title>
                <Text>{vacancy.description}</Text>
            </ShadowWrapper>
        </Container>}

        {!vacancy && <ErrorPage />}
    </>)
}

export default VacancyPage
