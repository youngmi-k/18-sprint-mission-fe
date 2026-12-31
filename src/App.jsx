import './App.css';
import { ErrorBoundary } from './components/ErrorBoundary';
import Footer from './components/Footer';
import Header from './components/Header';
import ProductListPage from './components/ProductListPage';

function App() {
  return (
    <div className="layout">
      <Header />
      <ErrorBoundary>
        <ProductListPage />
      </ErrorBoundary>
      <Footer />
    </div>
  );
}

export default App;
