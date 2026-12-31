import { useParams } from 'react-router-dom';
import CatalogView from '../../components/CatalogView';

export default function BrandPage() {
  const { slug } = useParams();
  const decoded = decodeURIComponent(slug || '').replace(/-/g, ' ');
  return <CatalogView brandFilter={decoded} titleOverride={decoded} />;
}
