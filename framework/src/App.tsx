import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RegisterForm } from './components/RegisterForm';

export function App() {
  return (
    <>
      <Header />
      <main className="main">
        <RegisterForm />
      </main>
      <Footer />
    </>
  );
}
