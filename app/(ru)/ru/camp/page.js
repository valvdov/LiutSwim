import CampPage from '@/components/CampPage';
import {getContent} from '@/lib/content';
import {campMetadata} from '@/lib/campPage';

export const revalidate = 3600;

export async function generateMetadata() {
    return campMetadata('ru');
}

export default async function Page() {
    const content = await getContent();
    return <CampPage lang="ru" content={content}/>;
}
