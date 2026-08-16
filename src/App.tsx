import { initialStatementData } from './data/statementData';
import { StatementPage } from './components/StatementPage';

export default function App() {
  const data = initialStatementData;

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-0 m-0 print:p-0 print:m-0 selection:bg-blue-100">
      {/* Main Statement Content */}
      <main className="w-full max-w-[820px] mx-auto flex flex-col items-stretch p-0 m-0 space-y-0">
        {data.pages.map((page, idx) => (
          <StatementPage
            key={page.pageNumber || idx}
            data={data}
            pageIndex={idx}
          />
        ))}
      </main>
    </div>
  );
}



