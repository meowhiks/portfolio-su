import { createRoot } from 'react-dom/client';
import './index.css';
import { Layout } from './layout';
import Portfolio from './page';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Элемент #root не найден в index.html');
}

createRoot(root).render(
  <Layout>
    <Portfolio />
  </Layout>
);
