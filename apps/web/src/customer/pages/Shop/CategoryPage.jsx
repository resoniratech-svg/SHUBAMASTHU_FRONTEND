import { useParams } from 'react-router-dom';
import CatalogView from '../../components/CatalogView';

export default function CategoryPage() {
  const { slug } = useParams();
  return <CatalogView categorySlug={slug} />;
}
