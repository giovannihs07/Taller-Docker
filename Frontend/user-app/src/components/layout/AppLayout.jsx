import Navbar from './Navbar';

export default function AppLayout({ children, title }) {
  return (
    <div className="app-layout">
      <Navbar title={title} />
      <main className="app-layout__content">{children}</main>
    </div>
  );
}
